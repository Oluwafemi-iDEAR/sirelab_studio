import { defineField, defineType } from "sanity";
import { orderRankField } from "@sanity/orderable-document-list";

export const outstandingStudent = defineType({
  name: "outstandingStudent",
  title: "Hall of Fame Entry",
  type: "document",
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "award",
      title: "Award / recognition",
      type: "string",
      description: 'e.g. "Outstanding Undergraduate Researcher"',
    }),
    defineField({
      name: "year",
      type: "string",
      description: 'e.g. "Class of 2025"',
    }),
    defineField({
      name: "program",
      title: "Program / discipline",
      type: "string",
    }),
    defineField({
      name: "achievement",
      title: "Achievement note",
      type: "text",
      rows: 4,
      description: "A short note on what they achieved",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "quote",
      title: "Quote (optional)",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "linkedin",
      title: "Profile URL",
      type: "url",
    }),
    defineField({
      name: "featured",
      title: "Feature as lead honoree",
      type: "boolean",
    }),
    orderRankField({ type: "outstandingStudent" }),
  ],
  preview: {
    select: { title: "name", subtitle: "award", media: "image" },
  },
});
