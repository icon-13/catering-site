import { defineConfig, buildLegacyTheme } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";
import { SettingsIcon } from "./schemaTypes/icons";

// Palette: deep forest + ivory + terracotta, tuned for readability
const theme = buildLegacyTheme({
  // Base: text and surface
  "--black": "#13211a",            // main text (very dark green)
  "--white": "#fffdf8",            // form surface (warm near-white)
  "--gray": "#5f655c",             // secondary text and icons
  "--gray-base": "#5f655c",

  // Panels and inputs
  "--component-bg": "#fffdf8",
  "--component-text-color": "#13211a",

  // Brand and focus
  "--brand-primary": "#a63f22",    // terracotta, about 6:1 on near-white
  "--focus-color": "#a63f22",

  // Buttons
  "--default-button-color": "#5f655c",
  "--default-button-primary-color": "#a63f22",
  "--default-button-success-color": "#2c7a4b",
  "--default-button-warning-color": "#b4690e",
  "--default-button-danger-color": "#c0392b",

  // Left navigation bar
  "--main-navigation-color": "#12241a",           // deep forest
  "--main-navigation-color--inverted": "#f6f1e6", // ivory text on it

  // Status colours (published, errors, etc.)
  "--state-info-color": "#2b6a8a",
  "--state-success-color": "#2c7a4b",
  "--state-warning-color": "#b4690e",
  "--state-danger-color": "#c0392b",
});

export default defineConfig({
  name: "default",
  title: "Website Manager",
  projectId: "170lxb79",
  dataset: "production",
  theme,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Your website")
          .items([
            S.listItem()
              .title("Site settings")
              .icon(SettingsIcon)
              .id("settings")
              .child(S.document().schemaType("settings").documentId("settings")),
            S.divider(),
            ...S.documentTypeListItems().filter((i) => i.getId() !== "settings"),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});