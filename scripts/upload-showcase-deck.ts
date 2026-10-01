/**
 * Uploads the About-page slide deck (PDF) to Sanity and wires it into the
 * `aboutPage` singleton's `showcase` field, so the embedded viewer on the live
 * site picks it up.
 *
 *   cd studio && npm run upload:deck
 *
 * Uses the logged-in user token (`--with-user-token`), so run `sanity login`
 * first. Re-running is safe: it replaces the showcase with a freshly uploaded
 * asset. Edit the constants below to change the file, heading, or intro.
 */
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { readFile } from "node:fs/promises";

import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2024-10-01" });

const here = dirname(fileURLToPath(import.meta.url));

// Source PDF (same file the static fallback points at) and the copy shown.
const PDF_PATH = join(here, "..", "..", "sirelab", "public", "slides", "sire-showcase.pdf");
const HEADING = "The Story Continues";
const INTRO =
  "Research. Mentorship. Exposure. Impact. A look at SIRE milestones, student achievements, and award-winning work.";
const DOWNLOAD_LABEL = "Download full deck (PDF)";

async function run() {
  console.log(`Reading ${PDF_PATH} ...`);
  const buffer = await readFile(PDF_PATH);
  console.log(`  ${(buffer.length / 1024 / 1024).toFixed(1)} MB`);

  console.log("Uploading PDF asset to Sanity ...");
  const asset = await client.assets.upload("file", buffer, {
    filename: "sire-showcase.pdf",
    contentType: "application/pdf",
  });
  console.log(`  asset _id: ${asset._id}`);

  console.log('Patching aboutPage.showcase ...');
  await client
    .patch("aboutPage")
    .set({
      showcase: {
        heading: HEADING,
        intro: INTRO,
        downloadLabel: DOWNLOAD_LABEL,
        pdf: {
          _type: "file",
          asset: { _type: "reference", _ref: asset._id },
        },
      },
    })
    .commit();

  console.log("Done. The deck is now live on the About page.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
