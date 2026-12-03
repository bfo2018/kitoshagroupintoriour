import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  description: "Case studies shown on the marketing home page",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "beforeLabel",
      title: "Before label",
      type: "string",
      initialValue: "Before",
    }),
    defineField({
      name: "afterLabel",
      title: "After label",
      type: "string",
      initialValue: "After",
    }),
    defineField({
      name: "beforeImage",
      title: "Before image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "afterImage",
      title: "After image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "beforeTone",
      title: "Before atmosphere CSS",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "afterTone",
      title: "After atmosphere CSS",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "span",
      title: "Bento span",
      type: "string",
      options: {
        list: [
          { title: "Large", value: "large" },
          { title: "Medium", value: "medium" },
          { title: "Tall", value: "tall" },
        ],
      },
      initialValue: "medium",
    }),
    defineField({
      name: "featured",
      title: "Featured on home",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "location",
      media: "afterImage",
    },
  },
});
