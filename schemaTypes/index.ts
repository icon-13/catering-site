import { defineField, defineType, type FieldDefinition, type Rule } from "sanity";

// A field with an English box and an optional Kiswahili box
const bi = (name: string, title: string, long = false) =>
  defineField({
    name,
    title,
    type: "object",
    fields: [
      defineField({ name: "en", title: "English", type: long ? "text" : "string" }),
      defineField({ name: "sw", title: "Kiswahili (optional)", type: long ? "text" : "string" }),
    ],
  });

const doc = (name: string, title: string, fields: FieldDefinition[], previewTitle: string) =>
  defineType({
    name,
    title,
    type: "document",
    fields,
    preview: { select: { title: previewTitle } },
  });

const pos = defineField({ name: "order", title: "Position (1 shows first)", type: "number" });
const price = defineField({
  name: "price",
  title: "Price (TZS)",
  type: "number",
  validation: (r: Rule) => r.required().min(0),
});
const photo = (name: string, title: string) =>
  defineField({ name, title, type: "image", options: { hotspot: true } });

export const schemaTypes = [
  doc(
    "settings",
    "Site settings",
    [
      defineField({ name: "name", title: "Business name", type: "string" }),
      defineField({
        name: "whatsapp",
        title: "WhatsApp number (255…, no + sign)",
        type: "string",
        validation: (r: Rule) => r.regex(/^255\d{9}$/, { name: "number" }).error("Use the format 255712345678"),
      }),
      defineField({ name: "phone", title: "Phone number (as shown on site)", type: "string" }),
      defineField({ name: "email", title: "Email", type: "string" }),
      defineField({ name: "instagram", title: "Instagram handle", type: "string" }),
      bi("hours", "Opening hours"),
      photo("heroImage", "Main photo (top of the website)"),
      photo("storyImage", "Photo for the “Our kitchen” section"),
      bi("story", "Our kitchen story", true),
    ],
    "name"
  ),

  doc(
    "menuCategory",
    "Menu section (e.g. Rice, From the fire)",
    [
      bi("title", "Section name"),
      pos,
      defineField({
        name: "items",
        title: "Dishes",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              defineField({ name: "name", title: "Dish name", type: "string", validation: (r: Rule) => r.required() }),
              defineField({ name: "en", title: "Description (English)", type: "text", rows: 2 }),
              defineField({ name: "sw", title: "Description (Kiswahili, optional)", type: "text", rows: 2 }),
            ],
            preview: { select: { title: "name", subtitle: "en" } },
          },
        ],
      }),
    ],
    "title.en"
  ),

  doc(
    "pkg",
    "Package",
    [
      defineField({ name: "name", title: "Package name", type: "string", validation: (r: Rule) => r.required() }),
      defineField({ ...price, title: "Price per guest (TZS)" }),
      bi("description", "Short description"),
    ],
    "name"
  ),

  doc(
    "extra",
    "Add-on (tents, decor, etc.)",
    [bi("name", "Add-on name"), defineField({ ...price, title: "Price per event (TZS)" })],
    "name.en"
  ),

  doc(
    "galleryPhoto",
    "Gallery photo",
    [photo("image", "Photo"), defineField({ name: "caption", title: "Caption", type: "string" }), pos],
    "caption"
  ),

  doc(
    "review",
    "Customer review",
    [
      bi("quote", "What they said", true),
      defineField({ name: "author", title: "Name and event, e.g. Bride, Masaki", type: "string" }),
    ],
    "author"
  ),

  doc("faq", "Question and answer", [bi("question", "Question"), bi("answer", "Answer", true), pos], "question.en"),
];