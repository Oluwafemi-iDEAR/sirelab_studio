/**
 * Seeds the Sanity dataset with the SIRE Lab content that ships as static
 * fallback in the website (src/data/*). Run once after creating the project:
 *
 *   cd studio && npm install && npm run seed
 *
 * Uses the logged-in user token (`--with-user-token`), so run `sanity login`
 * first. Re-running is safe: every document uses a deterministic _id with
 * createOrReplace.
 */
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { readFile } from "node:fs/promises";

import { getCliClient } from "sanity/cli";

import { heroSlides } from "../../sirelab/src/data/heroSlides";
import { homeStats, students } from "../../sirelab/src/data/homeStats";
import { researchFocus } from "../../sirelab/src/data/researchFocus";
import { researchHighlights } from "../../sirelab/src/data/researchHighlights";
import { publications } from "../../sirelab/src/data/publications";
import { events } from "../../sirelab/src/data/events";
import { team } from "../../sirelab/src/data/team";
import { milestones } from "../../sirelab/src/data/milestones";
import { faqs } from "../../sirelab/src/data/faqs";
import { programContacts } from "../../sirelab/src/data/programContacts";
import { courses } from "../../sirelab/src/data/courses";
import { siteSettings } from "../../sirelab/src/data/siteSettings";
import { aboutContent } from "../../sirelab/src/data/aboutContent";

const client = getCliClient({ apiVersion: "2024-10-01" });

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = join(here, "..", "..", "sirelab", "public");

const assetCache = new Map<string, unknown>();

/** Upload an image (local /images path or remote URL) and return an image ref. */
async function imageRef(source?: string) {
  if (!source) return undefined;
  if (assetCache.has(source)) return assetCache.get(source);

  try {
    let buffer: Buffer;
    let filename: string;

    if (source.startsWith("http")) {
      const res = await fetch(source);
      if (!res.ok) throw new Error(`fetch ${res.status}`);
      buffer = Buffer.from(await res.arrayBuffer());
      filename = source.split("/").pop()?.split("?")[0] || "image";
    } else {
      const filePath = join(publicDir, source.replace(/^\//, ""));
      buffer = await readFile(filePath);
      filename = source.split("/").pop() || "image";
    }

    const asset = await client.assets.upload("image", buffer, { filename });
    const ref = { _type: "image", asset: { _type: "reference", _ref: asset._id } };
    assetCache.set(source, ref);
    return ref;
  } catch (error) {
    console.warn(`  ! Skipped image ${source}: ${(error as Error).message}`);
    return undefined;
  }
}

/** Convert a plain string into a single Portable Text block. */
function toBlocks(text?: string) {
  if (!text) return undefined;
  return [
    {
      _type: "block",
      _key: "b0",
      style: "normal",
      markDefs: [],
      children: [{ _type: "span", _key: "s0", text, marks: [] }],
    },
  ];
}

function orderRank(index: number) {
  // Lexically sortable rank compatible with @sanity/orderable-document-list.
  return String(index).padStart(6, "0");
}

async function run() {
  const docs: Record<string, unknown>[] = [];

  console.log("Preparing documents…");

  // Disciplines (taxonomy) derived from program contacts + courses.
  const disciplineNames = [
    ...new Set([
      ...programContacts.map((c) => c.discipline),
      ...courses.map((c) => c.discipline).filter(Boolean),
    ]),
  ] as string[];
  const disciplineId = (name: string) =>
    "discipline-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  for (const name of disciplineNames) {
    docs.push({
      _id: disciplineId(name),
      _type: "discipline",
      name,
      slug: { _type: "slug", current: disciplineId(name).replace("discipline-", "") },
    });
  }

  // Students
  for (const [i, s] of students.entries()) {
    docs.push({
      _id: "student-" + i,
      _type: "student",
      name: s.name,
      linkedin: s.linkedin,
    });
  }

  // Hero slides
  for (const [i, slide] of heroSlides.entries()) {
    docs.push({
      _id: slide.id,
      _type: "heroSlide",
      title: slide.title,
      eyebrow: slide.eyebrow,
      description: slide.description,
      image: await imageRef(slide.image),
      imagePosition: slide.imagePosition,
      ctaPrimary: slide.ctaPrimary,
      ctaSecondary: slide.ctaSecondary,
      orderRank: orderRank(i),
    });
  }

  // Homepage stats (reference all students on the students stat)
  for (const [i, stat] of homeStats.entries()) {
    docs.push({
      _id: "stat-" + stat.key,
      _type: "siteStat",
      key: stat.key,
      label: stat.label,
      value: stat.value,
      hasModal: stat.hasModal,
      modalTitle: stat.modalTitle,
      modalContent: toBlocks(stat.modalContent as string),
      hasSearch: stat.hasSearch,
      students: stat.hasSearch
        ? students.map((_, si) => ({
            _type: "reference",
            _key: "st" + si,
            _ref: "student-" + si,
          }))
        : undefined,
      orderRank: orderRank(i),
    });
  }

  // Research areas: focus tiles + highlights
  for (const [i, area] of researchFocus.entries()) {
    docs.push({
      _id: "research-" + area.id,
      _type: "researchArea",
      title: area.title,
      slug: { _type: "slug", current: area.id },
      image: await imageRef(area.image),
      shortDescription: area.shortDescription,
      link: { label: "Learn more", href: area.link },
      isFocusTile: true,
      orderRank: orderRank(i),
    });
  }
  for (const [i, hl] of researchHighlights.entries()) {
    docs.push({
      _id: "highlight-" + hl.id,
      _type: "researchArea",
      title: hl.title,
      slug: { _type: "slug", current: hl.id },
      image: await imageRef(hl.image),
      shortDescription: hl.description,
      link: hl.link,
      isHighlight: true,
      orderRank: orderRank(100 + i),
    });
  }

  // Publications
  for (const pub of publications) {
    docs.push({
      _id: pub.id,
      _type: "publication",
      title: pub.title,
      year: pub.year,
      type: pub.type,
      authors: pub.authors,
      venue: pub.venue,
      doi: pub.doi,
      openAccess: pub.openAccess,
      links: pub.links,
      tags: pub.tags,
      featured: pub.featured,
    });
  }

  // Events
  for (const ev of events) {
    docs.push({
      _id: ev.id,
      _type: "event",
      title: ev.title,
      status: ev.status,
      image: await imageRef(ev.image),
      date: ev.date ? new Date(ev.date).toISOString() : undefined,
      dateLabel: ev.dateLabel,
      description: ev.description,
      tags: ev.tags,
      resourceLinks: ev.resourceLinks?.map((r, ri) => ({ ...r, _key: "r" + ri })),
      cta: ev.cta ? { label: ev.cta.label, url: ev.cta.href } : undefined,
    });
  }

  // Team
  for (const [i, member] of team.entries()) {
    docs.push({
      _id: member.id,
      _type: "teamMember",
      name: member.name,
      role: member.role,
      office: member.office,
      researchInterests: member.researchInterests,
      photo: await imageRef(member.photo),
      links: member.links,
      orderRank: orderRank(i),
    });
  }

  // Milestones
  for (const [i, m] of milestones.entries()) {
    docs.push({
      _id: m.id,
      _type: "milestone",
      year: m.year,
      description: m.description,
      orderRank: orderRank(i),
    });
  }

  // FAQs
  for (const [i, f] of faqs.entries()) {
    docs.push({
      _id: f.id,
      _type: "faq",
      question: f.question,
      answer: toBlocks(f.answer as string),
      defaultOpen: f.defaultOpen,
      orderRank: orderRank(i),
    });
  }

  // Program contacts (reference disciplines)
  for (const [i, c] of programContacts.entries()) {
    docs.push({
      _id: "contact-" + c.id,
      _type: "programContact",
      discipline: { _type: "reference", _ref: disciplineId(c.discipline) },
      disciplineName: c.discipline,
      lead: c.lead,
      email: c.email,
      orderRank: orderRank(i),
    });
  }

  // Courses
  for (const [i, course] of courses.entries()) {
    docs.push({
      _id: course.id,
      _type: "course",
      title: course.title,
      code: course.code,
      description: course.description,
      term: course.term,
      discipline: course.discipline
        ? { _type: "reference", _ref: disciplineId(course.discipline) }
        : undefined,
      disciplineName: course.discipline,
      link: course.link,
      orderRank: orderRank(i),
    });
  }

  // Singletons
  docs.push({
    _id: "siteSettings",
    _type: "siteSettings",
    footerTagline: siteSettings.footerTagline,
    address: siteSettings.address,
    phone: siteSettings.phone,
    officeHours: siteSettings.officeHours,
    primaryEmail: siteSettings.primaryEmail,
    socials: siteSettings.socials,
    googleMapsEmbedUrl: siteSettings.googleMapsEmbedUrl,
    logos: {
      sireLogo: await imageRef(siteSettings.logos.sireLogo),
      sireIcon: await imageRef(siteSettings.logos.sireIcon),
      msuLogo: await imageRef(siteSettings.logos.msuLogo),
      favicon: await imageRef(siteSettings.logos.favicon),
    },
    footerExploreLinks: siteSettings.footerExploreLinks.map((l, i) => ({
      ...l,
      _key: "e" + i,
    })),
    footerResourceLinks: siteSettings.footerResourceLinks.map((l, i) => ({
      ...l,
      _key: "r" + i,
    })),
    web3formsAccessKey: siteSettings.web3formsAccessKey,
  });

  docs.push({
    _id: "aboutPage",
    _type: "aboutPage",
    hero: aboutContent.hero,
    about: aboutContent.about,
    mission: aboutContent.mission,
    vision: {
      ...aboutContent.vision,
      stats: aboutContent.vision.stats.map((s, i) => ({ ...s, _key: "v" + i })),
    },
    whatWeDo: {
      ...aboutContent.whatWeDo,
      cards: aboutContent.whatWeDo.cards.map((c, i) => ({ ...c, _key: "c" + i })),
    },
  });

  console.log(`Committing ${docs.length} documents…`);
  let tx = client.transaction();
  for (const doc of docs) {
    tx = tx.createOrReplace(doc as never);
  }
  await tx.commit();
  console.log("✓ Seed complete.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
