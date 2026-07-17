import { defineArrayMember, defineField, defineType } from "sanity";

export const publication = defineType({
  name: "publication",
  title: "Publication",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "year",
      type: "number",
      validation: (rule) =>
        rule.required().integer().min(1990).max(2100),
    }),
    defineField({
      name: "type",
      type: "string",
      options: {
        list: [
          { title: "Journal", value: "journal" },
          { title: "Conference", value: "conference" },
          { title: "Book / Chapter", value: "book" },
          { title: "Report", value: "report" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "authors",
      type: "string",
      description: "Semicolon-separated, e.g. Doe, J.; Smith, A.",
    }),
    defineField({ name: "venue", title: "Journal / venue", type: "string" }),
    defineField({ name: "doi", title: "DOI", type: "string" }),
    defineField({ name: "openAccess", title: "Open access", type: "boolean" }),
    defineField({ name: "links", type: "pubLinks" }),
    defineField({
      name: "tags",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "featured",
      title: "Feature on homepage spotlight",
      type: "boolean",
    }),
    defineField({ name: "abstract", type: "blockContent" }),
  ],
  orderings: [
    {
      title: "Year, newest",
      name: "yearDesc",
      by: [
        { field: "year", direction: "desc" },
        { field: "title", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: { title: "title", year: "year", type: "type" },
    prepare({ title, year, type }) {
      return { title, subtitle: [year, type].filter(Boolean).join(" • ") };
    },
  },
});
