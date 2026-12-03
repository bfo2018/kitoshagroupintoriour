import { defineField, defineType } from "sanity";

import {
  designItemMember,
  finishMember,
  tierMultipliersFields,
} from "@/sanity/schemas/objects";

const styleOptions = [
  { title: "Modern", value: "Modern" },
  { title: "Minimal", value: "Minimal" },
  { title: "Luxury", value: "Luxury" },
  { title: "Contemporary", value: "Contemporary" },
  { title: "Classic", value: "Classic" },
  { title: "Industrial", value: "Industrial" },
  { title: "Clinical", value: "Clinical" },
  { title: "Academic", value: "Academic" },
];

export const design = defineType({
  name: "design",
  title: "Design",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "media", title: "Media" },
    { name: "pricing", title: "Pricing" },
    { name: "items", title: "Items" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "content",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      group: "content",
      to: [{ type: "category" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "style",
      title: "Style",
      type: "string",
      group: "content",
      options: { list: styleOptions },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "string",
      group: "content",
      description: "Short card teaser",
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 5,
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      group: "content",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      group: "content",
      initialValue: 0,
    }),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array",
      group: "media",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt text",
              type: "string",
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "panorama360",
      title: "360° panorama",
      type: "file",
      group: "media",
      options: { accept: "image/*" },
      description: "Equirectangular panorama used when no GLB is present",
    }),
    defineField({
      name: "glbModel",
      title: "GLB model",
      type: "file",
      group: "media",
      options: { accept: ".glb,.gltf" },
    }),
    defineField({
      name: "glbPoster",
      title: "GLB poster",
      type: "image",
      group: "media",
    }),
    defineField({
      name: "iosSrc",
      title: "iOS USDZ (optional)",
      type: "url",
      group: "media",
    }),
    defineField({
      name: "basePrice",
      title: "Base price (INR, ex-GST)",
      type: "number",
      group: "pricing",
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: "tierMultipliers",
      title: "Tier multipliers",
      type: "object",
      group: "pricing",
      fields: tierMultipliersFields,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "finishes",
      title: "Finishes",
      type: "array",
      group: "pricing",
      of: [finishMember],
      description: "Swatches that recolor the 3D viewer live",
    }),
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      group: "items",
      of: [designItemMember],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: "specs",
      title: "Specs",
      type: "array",
      group: "items",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "deliveryDays",
      title: "Delivery (days)",
      type: "number",
      group: "items",
      validation: (rule) => rule.required().min(1).integer(),
    }),
  ],
  preview: {
    select: {
      title: "name",
      style: "style",
      category: "category.title",
      media: "gallery.0",
    },
    prepare({ title, style, category, media }) {
      return {
        title,
        subtitle: [category, style].filter(Boolean).join(" · "),
        media,
      };
    },
  },
});
