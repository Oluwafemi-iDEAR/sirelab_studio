import { defineArrayMember, defineField, defineType } from "sanity";

export const event = defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "status",
      type: "string",
      options: {
        list: [
          { title: "Upcoming", value: "upcoming" },
          { title: "Past", value: "past" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "date",
      type: "datetime",
      description: "Used for sorting",
    }),
    defineField({
      name: "dateLabel",
      type: "string",
      description: 'Human-friendly, e.g. "Oct 12, 2025" or "Summer 2021 — Virtual"',
    }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({
      name: "tags",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "resourceLinks",
      type: "array",
      of: [defineArrayMember({ type: "resourceLink" })],
    }),
    defineField({ name: "cta", title: "Primary CTA", type: "resourceLink" }),
  ],
  orderings: [
    {
      title: "Date, newest",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", status: "status", dateLabel: "dateLabel", media: "image" },
    prepare({ title, status, dateLabel, media }) {
      return {
        title,
        subtitle: [status, dateLabel].filter(Boolean).join(" • "),
        media,
      };
    },
  },
});
