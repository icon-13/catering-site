import { defineArrayMember, defineField, defineType, type FieldDefinition } from "sanity";
import { SettingsIcon, MenuIcon, BoxIcon, TagIcon, PhotoIcon, QuoteIcon, HelpIcon } from "./icons";

// English box + optional Kiswahili box (plain list of fields)
const biFields = (long = false) => [
  defineField({ name: "en", title: "English", type: long ? "text" : "string" }),
  defineField({ name: "sw", title: "Kiswahili (optional)", type: long ? "text" : "string" }),
];

// The same, as a named field. The two boxes sit side by side.
const bi = (name: string, title: string, long = false, description?: string) =>
  defineField({ name, title, description, type: "object", options: { columns: 2 }, fields: biFields(long) });

const photo = (name: string, title: string, description?: string) =>
  defineField({ name, title, description, type: "image", options: { hotspot: true } });

const pos = defineField({
  name: "order",
  title: "Position",
  description: "1 shows first, 2 second, and so on.",
  type: "number",
});

const priceField = (title: string) =>
  defineField({
    name: "price",
    title,
    description: "Numbers only, no commas. Example: 28000",
    type: "number",
    validation: (r) => r.required().min(0),
  });

// Put a list of fields into a tab
const inGroup = (group: string, fields: FieldDefinition[]) =>
  fields.map((f) => ({ ...f, group })) as FieldDefinition[];

const doc = (
  name: string,
  title: string,
  icon: any,
  fields: FieldDefinition[],
  preview: any,
  groups?: { name: string; title: string; default?: boolean }[]
) => defineType({ name, title, icon, type: "document", fields, groups, preview });

export const schemaTypes = [
  doc(
    "settings",
    "Site settings",
    SettingsIcon,
    [
      ...inGroup("contact", [
        defineField({ name: "name", title: "Business name", type: "string" }),
        defineField({
          name: "whatsapp",
          title: "WhatsApp number",
          description: "Start with 255, no plus sign, no spaces. Example: 255712345678",
          type: "string",
          validation: (r) => r.regex(/^255\d{9}$/, { name: "number" }).error("Use the format 255712345678"),
        }),
        defineField({ name: "phone", title: "Phone number (as shown on the site)", type: "string" }),
        defineField({ name: "email", title: "Email", type: "string" }),
        defineField({ name: "instagram", title: "Instagram handle", type: "string" }),
        defineField({ name: "mapUrl", title: "Google Maps link", type: "url" }),
        bi("hours", "Opening hours"),
        defineField({
          name: "areas",
          title: "Areas you serve",
          description: "Type an area and press Enter to add it.",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
        }),
        defineField({
          name: "payments",
          title: "Payment methods",
          description: "For example M-Pesa, Tigo Pesa, Bank transfer.",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
        }),
      ]),

      ...inGroup("home", [
        bi("headline", "Main headline", false, "Put *stars* around the words you want highlighted."),
        bi("intro", "Intro text under the headline", true),
        photo("heroImage", "Main photo", "The big photo at the top. Use a bright, wide photo of your food."),
        defineField({
          name: "stats",
          title: "Numbers row",
          description: "Only add numbers that are true. Delete the rest.",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({ name: "value", title: "Number or text, e.g. 500+", type: "string" }),
                defineField({ name: "label", title: "Label", type: "object", options: { columns: 2 }, fields: biFields() }),
              ],
              preview: { select: { title: "value", subtitle: "label.en" } },
            }),
          ],
        }),
        defineField({
          name: "events",
          title: "Event types in the booking form",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              options: { columns: 2 },
              fields: biFields(),
              preview: { select: { title: "en" } },
            }),
          ],
        }),
        defineField({
          name: "steps",
          title: "How it works (steps)",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({ name: "title", title: "Step title", type: "object", options: { columns: 2 }, fields: biFields() }),
                defineField({ name: "text", title: "Step text", type: "object", options: { columns: 2 }, fields: biFields(true) }),
              ],
              preview: { select: { title: "title.en", subtitle: "text.en" } },
            }),
          ],
        }),
      ]),

      ...inGroup("kitchen", [
        photo("storyImage", "Photo for “Our kitchen”"),
        bi("story", "Our kitchen story", true),
        defineField({
          name: "storyPoints",
          title: "Short points",
          description: "For example: Halal kitchen, Cooked fresh on the day.",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              options: { columns: 2 },
              fields: biFields(),
              preview: { select: { title: "en" } },
            }),
          ],
        }),
      ]),
    ],
    {
      select: { title: "name" },
      prepare: ({ title }: any) => ({ title: title || "Site settings", subtitle: "Contact, photos and main text" }),
    },
    [
      { name: "contact", title: "Contact and payments", default: true },
      { name: "home", title: "Homepage" },
      { name: "kitchen", title: "Our kitchen" },
    ]
  ),

  doc(
    "menuCategory",
    "Menu section (e.g. Rice, From the fire)",
    MenuIcon,
    [
      bi("title", "Section name"),
      pos,
      defineField({
        name: "items",
        title: "Dishes",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            fields: [
              defineField({ name: "name", title: "Dish name", type: "string", validation: (r) => r.required() }),
              defineField({ name: "en", title: "Description (English)", type: "text", rows: 2 }),
              defineField({ name: "sw", title: "Description (Kiswahili, optional)", type: "text", rows: 2 }),
            ],
            preview: { select: { title: "name", subtitle: "en" } },
          }),
        ],
      }),
    ],
    {
      select: { title: "title.en", items: "items" },
      prepare: ({ title, items }: any) => ({
        title: title || "Untitled section",
        subtitle: `${items?.length || 0} dishes`,
      }),
    }
  ),

  doc(
    "pkg",
    "Package",
    BoxIcon,
    [
      defineField({ name: "name", title: "Package name", type: "string", validation: (r) => r.required() }),
      priceField("Price per guest (TZS)"),
      bi("description", "Short description"),
    ],
    {
      select: { title: "name", price: "price" },
      prepare: ({ title, price }: any) => ({
        title,
        subtitle: price ? `TZS ${Number(price).toLocaleString("en-US")} per guest` : "No price yet",
      }),
    }
  ),

  doc(
    "extra",
    "Add-on (tents, decor, etc.)",
    TagIcon,
    [bi("name", "Add-on name"), priceField("Price per event (TZS)")],
    {
      select: { title: "name.en", price: "price" },
      prepare: ({ title, price }: any) => ({
        title,
        subtitle: price ? `TZS ${Number(price).toLocaleString("en-US")} per event` : "No price yet",
      }),
    }
  ),

  doc(
    "galleryPhoto",
    "Gallery photo",
    PhotoIcon,
    [photo("image", "Photo"), defineField({ name: "caption", title: "Caption", type: "string" }), pos],
    {
      select: { title: "caption", media: "image" },
      prepare: ({ title, media }: any) => ({ title: title || "Photo", media }),
    }
  ),

  doc(
    "review",
    "Customer review",
    QuoteIcon,
    [
      bi("quote", "What they said", true),
      defineField({ name: "author", title: "Name and event", description: "For example: Bride, Masaki", type: "string" }),
    ],
    { select: { title: "author", subtitle: "quote.en" } }
  ),

  doc("faq", "Question and answer", HelpIcon, [bi("question", "Question"), bi("answer", "Answer", true), pos], {
    select: { title: "question.en", subtitle: "answer.en" },
  }),
];