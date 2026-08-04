import type { StructureResolver } from "sanity/structure";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";

// Document types that editors reach through custom (grouped / singleton /
// orderable) list items. Everything else is hidden from the default root list.
const HIDDEN_TYPES = [
  "siteSettings",
  "aboutPage",
  "discipline",
  "heroSlide",
  "siteStat",
  "student",
  "researchArea",
  "teamMember",
  "milestone",
  "faq",
  "course",
  "publication",
  "event",
  "programContact",
  "outstandingStudent",
  "contactMessage",
  "subscriber",
];

export const deskStructure: StructureResolver = (S, context) =>
  S.list()
    .title("Content")
    .items([
      // --- Singletons ---
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(
          S.document().schemaType("siteSettings").documentId("siteSettings"),
        ),
      S.listItem()
        .title("About Page")
        .id("aboutPage")
        .child(S.document().schemaType("aboutPage").documentId("aboutPage")),

      S.divider(),

      // --- Homepage ---
      orderableDocumentListDeskItem({
        type: "heroSlide",
        title: "Hero Slides",
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        type: "siteStat",
        title: "Homepage Stats",
        S,
        context,
      }),

      S.divider(),

      // --- Research ---
      orderableDocumentListDeskItem({
        type: "researchArea",
        title: "Research Areas",
        S,
        context,
      }),
      S.documentTypeListItem("publication").title("Publications"),

      S.divider(),

      // --- Events & Teaching ---
      S.documentTypeListItem("event").title("Events"),
      orderableDocumentListDeskItem({
        type: "course",
        title: "Courses",
        S,
        context,
      }),

      S.divider(),

      // --- People & About ---
      orderableDocumentListDeskItem({
        type: "teamMember",
        title: "Team Members",
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        type: "outstandingStudent",
        title: "Hall of Fame",
        S,
        context,
      }),
      S.documentTypeListItem("student").title("Students"),
      orderableDocumentListDeskItem({
        type: "milestone",
        title: "Milestones",
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        type: "faq",
        title: "FAQs",
        S,
        context,
      }),

      S.divider(),

      // --- Contact ---
      S.documentTypeListItem("programContact").title("Program Contacts"),
      S.documentTypeListItem("discipline").title("Disciplines"),

      S.divider(),

      // --- Inbox (website form submissions) ---
      S.documentTypeListItem("contactMessage").title("Contact Messages"),
      S.documentTypeListItem("subscriber").title("Subscribers"),

      S.divider(),

      // Any other registered types not explicitly listed above.
      ...S.documentTypeListItems().filter(
        (item) => !HIDDEN_TYPES.includes(item.getId() ?? ""),
      ),
    ]);
