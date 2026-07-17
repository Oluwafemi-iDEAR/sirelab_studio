import { defineField, defineType } from "sanity";
import { orderRankField } from "@sanity/orderable-document-list";

export const discipline = defineType({
  name: "discipline",
  title: "Discipline",
  type: "document",
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
    }),
  ],
  preview: { select: { title: "name" } },
});

export const programContact = defineType({
  name: "programContact",
  title: "Program Contact",
  type: "document",
  fields: [
    defineField({
      name: "discipline",
      type: "reference",
      to: [{ type: "discipline" }],
    }),
    defineField({
      name: "disciplineName",
      title: "Discipline name (fallback)",
      type: "string",
      description: "Used only if no discipline reference is set",
    }),
    defineField({ name: "lead", type: "string", initialValue: "TBD" }),
    defineField({
      name: "email",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    orderRankField({ type: "programContact" }),
  ],
  preview: {
    select: {
      refName: "discipline.name",
      fallback: "disciplineName",
      subtitle: "email",
    },
    prepare({ refName, fallback, subtitle }) {
      return { title: refName || fallback || "Program contact", subtitle };
    },
  },
});

export const course = defineType({
  name: "course",
  title: "Course",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "code", type: "string" }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "term", type: "string" }),
    defineField({
      name: "discipline",
      type: "reference",
      to: [{ type: "discipline" }],
    }),
    defineField({
      name: "disciplineName",
      title: "Discipline name (fallback)",
      type: "string",
    }),
    defineField({ name: "link", type: "url" }),
    orderRankField({ type: "course" }),
  ],
  preview: {
    select: { title: "title", code: "code" },
    prepare({ title, code }) {
      return { title, subtitle: code };
    },
  },
});
