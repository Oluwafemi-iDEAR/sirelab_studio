import { defineField, defineType } from "sanity";

const URL_SCHEMES = ["http", "https", "mailto", "tel"];

export const ctaLink = defineType({
  name: "ctaLink",
  title: "Call to action",
  type: "object",
  fields: [
    defineField({
      name: "label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "href",
      title: "URL or path",
      type: "string",
      description: "External URL, internal path (/about), mailto:, tel:, or #anchor",
      validation: (rule) => rule.required(),
    }),
  ],
});

export const resourceLink = defineType({
  name: "resourceLink",
  title: "Resource link",
  type: "object",
  fields: [
    defineField({
      name: "label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      type: "url",
      validation: (rule) =>
        rule.required().uri({ scheme: URL_SCHEMES, allowRelative: true }),
    }),
  ],
});

export const socialLinks = defineType({
  name: "socialLinks",
  title: "Social links",
  type: "object",
  options: { collapsible: true, collapsed: false },
  fields: [
    defineField({ name: "twitter", title: "X / Twitter", type: "url" }),
    defineField({ name: "linkedin", title: "LinkedIn", type: "url" }),
    defineField({ name: "youtube", title: "YouTube", type: "url" }),
  ],
});

export const pubLinks = defineType({
  name: "pubLinks",
  title: "Publication links",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({ name: "pdf", title: "PDF", type: "url" }),
    defineField({ name: "doi", title: "DOI", type: "url" }),
    defineField({ name: "slides", title: "Slides", type: "url" }),
    defineField({ name: "video", title: "Video", type: "url" }),
  ],
});

export const memberLinks = defineType({
  name: "memberLinks",
  title: "Member links",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({ name: "profile", title: "Profile", type: "url" }),
    defineField({
      name: "email",
      title: "Email (mailto:)",
      type: "string",
    }),
    defineField({ name: "scholar", title: "Google Scholar", type: "url" }),
    defineField({ name: "officeHours", title: "Office hours", type: "url" }),
  ],
});
