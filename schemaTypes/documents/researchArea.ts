import { defineField, defineType } from "sanity";
import { orderRankField } from "@sanity/orderable-document-list";

export const researchArea = defineType({
  name: "researchArea",
  title: "Research Area",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
    }),
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "shortDescription",
      title: "Short description",
      type: "text",
      rows: 3,
      description: "Used on tiles and highlight cards",
    }),
    defineField({ name: "description", title: "Full description", type: "blockContent" }),
    defineField({
      name: "link",
      title: "Link",
      type: "ctaLink",
    }),
    defineField({
      name: "isFocusTile",
      title: "Show in Research Focus grid",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "isHighlight",
      title: "Show in Research Highlights",
      type: "boolean",
    }),
    orderRankField({ type: "researchArea" }),
  ],
  preview: {
    select: {
      title: "title",
      media: "image",
      focus: "isFocusTile",
      highlight: "isHighlight",
    },
    prepare({ title, media, focus, highlight }) {
      const flags = [focus && "Focus", highlight && "Highlight"]
        .filter(Boolean)
        .join(" · ");
      return { title, subtitle: flags || undefined, media };
    },
  },
});
