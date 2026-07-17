import { defineField, defineType } from "sanity";
import { orderRankField } from "@sanity/orderable-document-list";

export const teamMember = defineType({
  name: "teamMember",
  title: "Team Member",
  type: "document",
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "office", title: "Office / location", type: "string" }),
    defineField({
      name: "researchInterests",
      title: "Research interests",
      type: "string",
    }),
    defineField({
      name: "photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "links", type: "memberLinks" }),
    orderRankField({ type: "teamMember" }),
  ],
  preview: {
    select: { title: "name", subtitle: "role", media: "photo" },
  },
});

export const milestone = defineType({
  name: "milestone",
  title: "Milestone",
  type: "document",
  fields: [
    defineField({
      name: "year",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    orderRankField({ type: "milestone" }),
  ],
  preview: {
    select: { title: "year", subtitle: "description" },
  },
});

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    defineField({
      name: "question",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "answer",
      type: "blockContent",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "defaultOpen",
      title: "Open by default",
      type: "boolean",
    }),
    orderRankField({ type: "faq" }),
  ],
  preview: {
    select: { title: "question" },
  },
});
