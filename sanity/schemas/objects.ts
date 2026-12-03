import { defineArrayMember, defineField } from "sanity";

export const hotspotFields = [
  defineField({
    name: "x",
    title: "X",
    type: "number",
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "y",
    title: "Y",
    type: "number",
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "z",
    title: "Z",
    type: "number",
    validation: (rule) => rule.required(),
  }),
];

export const designItemMember = defineArrayMember({
  type: "object",
  name: "designItem",
  title: "Furniture item",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "material",
      title: "Material",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "qty",
      title: "Quantity",
      type: "number",
      initialValue: 1,
      validation: (rule) => rule.required().min(1).integer(),
    }),
    defineField({
      name: "price",
      title: "Unit price (INR, ex-GST)",
      type: "number",
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: "specs",
      title: "Item specs",
      type: "string",
    }),
    defineField({
      name: "hotspot",
      title: "3D hotspot",
      type: "object",
      fields: hotspotFields,
      options: { columns: 3 },
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "material", qty: "qty", price: "price" },
    prepare({ title, subtitle, qty, price }) {
      return {
        title,
        subtitle: `${subtitle} · ×${qty} · ₹${Number(price || 0).toLocaleString("en-IN")}`,
      };
    },
  },
});

export const finishMember = defineArrayMember({
  type: "object",
  name: "finishOption",
  title: "Finish",
  fields: [
    defineField({
      name: "id",
      title: "ID",
      type: "slug",
      options: { source: "name", maxLength: 64 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      options: {
        list: [
          { title: "Wood", value: "wood" },
          { title: "Laminate", value: "laminate" },
          { title: "Colour", value: "colour" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hex",
      title: "Swatch hex",
      type: "string",
      description: "e.g. #C8A96A — applied live in the 3D viewer",
      validation: (rule) =>
        rule.required().regex(/^#([0-9A-Fa-f]{6})$/, {
          name: "hex",
          invert: false,
        }),
    }),
    defineField({
      name: "priceMultiplier",
      title: "Price multiplier",
      type: "number",
      initialValue: 1,
      validation: (rule) => rule.required().min(0.5).max(2),
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "type", hex: "hex" },
    prepare({ title, subtitle, hex }) {
      return { title, subtitle: `${subtitle} · ${hex}` };
    },
  },
});

export const tierMultipliersFields = [
  defineField({
    name: "premium",
    title: "Premium multiplier",
    type: "number",
    initialValue: 1.35,
    validation: (rule) => rule.required().min(1),
  }),
  defineField({
    name: "signature",
    title: "Signature multiplier",
    type: "number",
    initialValue: 1.75,
    validation: (rule) => rule.required().min(1),
  }),
];
