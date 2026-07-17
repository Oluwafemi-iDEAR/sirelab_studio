import { defineArrayMember, defineField, defineType } from "sanity";
import { orderRankField } from "@sanity/orderable-document-list";

export const heroSlide = defineType({
  name: "heroSlide",
  title: "Hero Slide",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "eyebrow", type: "string" }),
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imagePosition",
      type: "string",
      description: "CSS object-position, e.g. center, top, 50% 30%",
    }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "ctaPrimary", title: "Primary CTA", type: "ctaLink" }),
    defineField({
      name: "ctaSecondary",
      title: "Secondary CTA",
      type: "ctaLink",
    }),
    orderRankField({ type: "heroSlide" }),
  ],
  preview: {
    select: { title: "title", subtitle: "eyebrow", media: "image" },
  },
});

export const siteStat = defineType({
  name: "siteStat",
  title: "Homepage Stat",
  type: "document",
  fields: [
    defineField({
      name: "key",
      type: "string",
      options: {
        list: [
          { title: "Labs", value: "labs" },
          { title: "Publications", value: "publications" },
          { title: "Students", value: "students" },
          { title: "Partners", value: "partners" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "value",
      type: "string",
      description: 'Displayed value, e.g. "6" or "120+"',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "hasModal", title: "Opens a modal?", type: "boolean" }),
    defineField({ name: "modalTitle", type: "string" }),
    defineField({ name: "modalContent", type: "blockContent" }),
    defineField({
      name: "hasSearch",
      title: "Show searchable student list?",
      type: "boolean",
    }),
    defineField({
      name: "students",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "student" }] })],
      hidden: ({ parent }) => parent?.key !== "students",
    }),
    orderRankField({ type: "siteStat" }),
  ],
  preview: {
    select: { title: "label", subtitle: "value" },
  },
});

export const student = defineType({
  name: "student",
  title: "Student",
  type: "document",
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "linkedin", title: "LinkedIn / profile URL", type: "url" }),
  ],
  preview: {
    select: { title: "name", subtitle: "linkedin" },
  },
});
