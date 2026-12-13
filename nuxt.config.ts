import { defineNuxtConfig } from "nuxt/config";
import { z } from "zod";
import icons from "./app/icons.ts";

export default defineNuxtConfig({
  modules: [
    "@nuxt/ui",
    "@nuxt/eslint",
    "@nuxthub/core",
    "nuxt-auth-utils",
    "nuxt-ui-colors-no-inline"
  ],

  devtools: {
    enabled: true
  },

  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      link: [
        { rel: "preconnect", href: "https://habbohistory.com" },
        { rel: "preconnect", href: "https://infohabbo.com" },
        { rel: "preconnect", href: "https://penguin-assets.ahmedrangel.com" }
      ]
    }
  },

  css: ["~/assets/css/main.css"],

  colorMode: {
    preference: "dark",
    fallback: "dark",
    classSuffix: ""
  },

  ui: {
    colorMode: true,
    fonts: true,
    colors: {
      primary: "yellow",
      neutral: "mist"
    }
  },

  runtimeConfig: {
    penguinMediaURL: "https://media.cplegacy.com/assets/media",
    public: {
      penguinMediaCDN: "https://penguin-assets.ahmedrangel.com",
      habboImageProvider: z.enum(["habbohistory", "infohabbo"]).default("infohabbo")
    }
  },

  features: {
    inlineStyles: false
  },

  experimental: {
    typedPages: true
  },

  compatibilityDate: "2026-11-04",

  hub: {
    cache: true,
    db: {
      dialect: "sqlite",
      casing: "snake_case"
    }
  },

  typescript: {
    strict: true
  },

  eslint: {
    config: {
      autoInit: false,
      stylistic: true
    }
  },

  fonts: {
    families: [
      { name: "Ubuntu", provider: "google", weights: [400, 500] }
    ]
  },

  icon: {
    provider: "none",
    clientBundle: {
      icons
    }
  }
});
