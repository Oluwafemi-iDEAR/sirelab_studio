import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "footerTagline",
      type: "text",
      rows: 2,
    }),
    defineField({ name: "address", type: "text", rows: 2 }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "officeHours", type: "string" }),
    defineField({
      name: "primaryEmail",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "socials", type: "socialLinks" }),
    defineField({
      name: "googleMapsEmbedUrl",
      title: "Google Maps embed URL",
      type: "url",
      description: "The src of the Google Maps iframe embed",
    }),
    defineField({
      name: "logos",
      type: "object",
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({
          name: "sireLogo",
          type: "image",
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "sireIcon", type: "image" }),
        defineField({
          name: "msuLogo",
          title: "MSU logo",
          type: "image",
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "favicon", type: "image" }),
      ],
    }),
    defineField({
      name: "footerExploreLinks",
      type: "array",
      of: [defineArrayMember({ type: "ctaLink" })],
    }),
    defineField({
      name: "footerResourceLinks",
      type: "array",
      of: [defineArrayMember({ type: "resourceLink" })],
    }),
    defineField({
      name: "web3formsAccessKey",
      title: "Web3Forms access key",
      type: "string",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
});
