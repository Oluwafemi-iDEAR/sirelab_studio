import { defineArrayMember, defineField, defineType } from "sanity";

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      type: "object",
      fields: [
        defineField({ name: "eyebrow", type: "string" }),
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "intro", type: "text", rows: 3 }),
      ],
    }),
    defineField({
      name: "about",
      title: "About SIRE",
      type: "object",
      fields: [
        defineField({ name: "heading", type: "string" }),
        defineField({
          name: "paragraphs",
          type: "array",
          of: [defineArrayMember({ type: "text" })],
        }),
        defineField({ name: "disciplinesHeading", type: "string" }),
        defineField({
          name: "disciplines",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
        }),
        defineField({ name: "studentPathwayHeading", type: "string" }),
        defineField({ name: "studentPathway", type: "text", rows: 3 }),
      ],
    }),
    defineField({
      name: "mission",
      type: "object",
      fields: [
        defineField({ name: "heading", type: "string" }),
        defineField({ name: "text", type: "text", rows: 4 }),
        defineField({
          name: "bullets",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
        }),
      ],
    }),
    defineField({
      name: "vision",
      type: "object",
      fields: [
        defineField({ name: "heading", type: "string" }),
        defineField({ name: "text", type: "text", rows: 4 }),
        defineField({
          name: "stats",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({ name: "label", type: "string" }),
                defineField({ name: "value", type: "string" }),
              ],
              preview: {
                select: { title: "value", subtitle: "label" },
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "whatWeDo",
      title: "What We Do",
      type: "object",
      fields: [
        defineField({ name: "heading", type: "string" }),
        defineField({
          name: "cards",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({ name: "title", type: "string" }),
                defineField({ name: "description", type: "text", rows: 3 }),
              ],
              preview: { select: { title: "title", subtitle: "description" } },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "showcase",
      title: "Slide Deck Showcase",
      description:
        "An embedded PDF deck shown on the About page between 'What We Do' and 'People'.",
      type: "object",
      fields: [
        defineField({ name: "heading", type: "string" }),
        defineField({ name: "intro", type: "text", rows: 3 }),
        defineField({
          name: "pdf",
          title: "Deck (PDF)",
          description: "Upload the presentation as a PDF (export PPTX → PDF).",
          type: "file",
          options: { accept: ".pdf" },
        }),
        defineField({
          name: "downloadLabel",
          title: "Download button label",
          type: "string",
          initialValue: "Download full deck (PDF)",
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "About Page" }),
  },
});
