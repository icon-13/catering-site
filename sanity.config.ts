import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'catering-site',

  projectId: '170lxb79',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})


import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "default",
  title: "Website Manager",
  projectId: "YOUR_PROJECT_ID", // keep your real generated ID here
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Your website")
          .items([
            S.listItem()
              .title("Site settings")
              .id("settings")
              .child(S.document().schemaType("settings").documentId("settings")),
            S.divider(),
            ...S.documentTypeListItems().filter((i) => i.getId() !== "settings"),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});