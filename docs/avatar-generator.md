# Avatar catalog integration

## Catalog data

The dashboard editor and overview use `app/data/avatar-generator/catalog.json`. The catalog
provides category metadata, figure sets, gender restrictions, color-slot counts, and selectable
palette colors. The editor omits sets marked `nft` from category options, counts, and random outfit
generation. Existing or imported figures can still retain those parts.

Starter figure strings are kept in `app/data/avatar-generator/default-outfit.ts`. The old
`scripts/sync-avatargenerate-data.mjs` still targets the previous AvatarGenerate schema and should
not be used to regenerate the active catalog without adapting its output.

## Figure strings

Each part is serialized as `type-setId[-colorId...]`; parts are joined with periods. Items with
color slots include one color ID per slot, while fixed-color items omit color IDs. Import also
accepts an optional `&gender=M` or `&gender=F` suffix.

## Preview

The app supports `habbohistory.com` and `infohabbo.com` for Habbo avatar images. Set
`runtimeConfig.public.habboImageProvider` in `nuxt.config.ts` to `habbohistory` or `infohabbo`; the
deployment environment can override it with `NUXT_PUBLIC_HABBO_IMAGE_PROVIDER`. The setting applies
to the editor, catalog, dashboard previews, presets, and scene overlays. InfoHabbo URLs translate
the existing size and dance-action parameters to its `fmt`, `fit`, and `dance` query options. If
the selected service is unavailable, change the Nuxt setting and restart/redeploy the app. Figure
lookups still use HabboHistory's data endpoint. This editor contains no Habbo avatar or clothing
sprite assets.

## Scope

This build uses Vue/Nuxt and the embedded catalog. Nitro Renderer, PixiJS, room rendering, Twitch,
backend services, and databases are out of scope.
