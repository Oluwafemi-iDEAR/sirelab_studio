import { defineCliConfig } from "sanity/cli";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? "your-project-id";
const dataset = process.env.SANITY_STUDIO_DATASET ?? "production";

export default defineCliConfig({
  deployment: { appId: 'e82c5ihwun56nv69f57e7tc3'},
  api: { projectId, dataset },
});
