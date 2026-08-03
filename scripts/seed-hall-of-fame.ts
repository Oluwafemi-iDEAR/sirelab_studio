/**
 * Targeted seed for the Hall of Fame feature. SAFE to run on the live dataset:
 * it only createOrReplaces the new outstandingStudent docs and the single new
 * hero slide (by their own deterministic ids) — no existing content is touched.
 *
 *   cd studio && npx sanity exec scripts/seed-hall-of-fame.ts --with-user-token
 *
 * Run once after deploying the code. Re-running is idempotent.
 */
import { getCliClient } from "sanity/cli";

import { hallOfFame } from "../../sirelab/src/data/hallOfFame";
import { heroSlides } from "../../sirelab/src/data/heroSlides";

const client = getCliClient({ apiVersion: "2024-10-01" });

const assetCache = new Map<string, unknown>();

async function imageRef(source?: string) {
  if (!source) return undefined;
  if (assetCache.has(source)) return assetCache.get(source);
  try {
    const res = await fetch(source);
    if (!res.ok) throw new Error(`fetch ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    const filename = source.split("/").pop()?.split("?")[0] || "image";
    const asset = await client.assets.upload("image", buffer, { filename });
    const ref = {
      _type: "image",
      asset: { _type: "reference", _ref: asset._id },
    };
    assetCache.set(source, ref);
    return ref;
  } catch (error) {
    console.warn(`  ! Skipped image ${source}: ${(error as Error).message}`);
    return undefined;
  }
}

const rank = (i: number) => String(i).padStart(6, "0");

async function run() {
  const docs: Record<string, unknown>[] = [];

  console.log("Preparing Hall of Fame entries…");
  for (const [i, s] of hallOfFame.entries()) {
    docs.push({
      _id: s.id,
      _type: "outstandingStudent",
      name: s.name,
      image: await imageRef(s.image),
      award: s.award,
      year: s.year,
      program: s.program,
      achievement: s.achievement,
      quote: s.quote,
      linkedin: s.linkedin,
      featured: s.featured,
      orderRank: rank(i),
    });
  }

  // The new homepage hero slide announcing the Hall of Fame.
  const heroSlide = heroSlides.find((h) => h.id === "hero-hall-of-fame");
  if (heroSlide) {
    console.log("Preparing hero slide…");
    docs.push({
      _id: heroSlide.id,
      _type: "heroSlide",
      title: heroSlide.title,
      eyebrow: heroSlide.eyebrow,
      description: heroSlide.description,
      image: await imageRef(heroSlide.image),
      imagePosition: heroSlide.imagePosition,
      ctaPrimary: heroSlide.ctaPrimary,
      ctaSecondary: heroSlide.ctaSecondary,
      // Sort ahead of the existing conference slides (which use "000000"+).
      orderRank: "0000",
    });
  }

  console.log(`Committing ${docs.length} documents…`);
  let tx = client.transaction();
  for (const doc of docs) tx = tx.createOrReplace(doc as never);
  await tx.commit();
  console.log("✓ Hall of Fame seed complete.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
