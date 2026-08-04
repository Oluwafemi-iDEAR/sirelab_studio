import { defineField, defineType } from "sanity";

export const contactMessage = defineType({
  name: "contactMessage",
  title: "Contact Message",
  type: "document",
  // Submissions are created by the website form; editors only review them.
  fields: [
    defineField({ name: "name", type: "string", readOnly: true }),
    defineField({ name: "email", type: "string", readOnly: true }),
    defineField({ name: "subject", type: "string", readOnly: true }),
    defineField({ name: "message", type: "text", rows: 5, readOnly: true }),
    defineField({ name: "submittedAt", type: "datetime", readOnly: true }),
    defineField({ name: "source", type: "string", readOnly: true }),
    defineField({
      name: "handled",
      title: "Marked as handled",
      type: "boolean",
      description: "Toggle once you've responded",
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "submittedDesc",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      name: "name",
      subject: "subject",
      submittedAt: "submittedAt",
      handled: "handled",
    },
    prepare({ name, subject, submittedAt, handled }) {
      const date = submittedAt
        ? new Date(submittedAt).toLocaleDateString()
        : "";
      return {
        title: `${handled ? "✓ " : ""}${name || "Unknown"}`,
        subtitle: [subject, date].filter(Boolean).join(" • "),
      };
    },
  },
});

export const subscriber = defineType({
  name: "subscriber",
  title: "Subscriber",
  type: "document",
  fields: [
    defineField({ name: "email", type: "string", readOnly: true }),
    defineField({ name: "submittedAt", type: "datetime", readOnly: true }),
    defineField({ name: "source", type: "string", readOnly: true }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "submittedDesc",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { email: "email", submittedAt: "submittedAt" },
    prepare({ email, submittedAt }) {
      const date = submittedAt
        ? new Date(submittedAt).toLocaleDateString()
        : "";
      return { title: email || "Unknown", subtitle: date };
    },
  },
});
