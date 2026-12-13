<script setup lang="ts">
const route = useRoute("overlay-user");
const { query, params } = route;
const { user } = params;

definePageMeta({ layout: false });

const tiles = computed(() => query.tiles === undefined ? OVERLAY_DEFAULTS.tiles : query.tiles === "true");
const tileColor = computed(() => parseHexColor(
  typeof query.tileColor === "string" ? query.tileColor : undefined
) ?? OVERLAY_DEFAULTS.tileColor);
const chat = computed(() => query.chat === undefined ? OVERLAY_DEFAULTS.chat : query.chat !== "false");
const backgroundColor = computed(() => {
  const queryValue = query.backgroundColor;
  return parseHexColor(typeof queryValue === "string" ? queryValue : undefined)
    ?? OVERLAY_DEFAULTS.backgroundColor;
});
const maxAvatars = computed(() => {
  const queryValue = query.maxAvatars;
  const parsedValue = typeof queryValue === "string" ? Number(queryValue) : OVERLAY_DEFAULTS.maxAvatars;
  if (!Number.isInteger(parsedValue)) return OVERLAY_DEFAULTS.maxAvatars;
  return Math.min(OVERLAY_LIMITS.maxAvatars.max, Math.max(OVERLAY_LIMITS.maxAvatars.min, parsedValue));
});
const timeout = computed(() => {
  const queryValue = query.timeout;
  const parsedValue = typeof queryValue === "string" ? Number(queryValue) : OVERLAY_DEFAULTS.timeout;
  if (!Number.isInteger(parsedValue)) return OVERLAY_DEFAULTS.timeout;
  return Math.min(
    OVERLAY_LIMITS.timeout.max,
    Math.max(OVERLAY_LIMITS.timeout.min, parsedValue)
  );
});
const defaultAvatar = computed(() => {
  const queryValue = query.defaultAvatar;
  if (queryValue === "habbo" || queryValue === "penguin" || queryValue === "random") return queryValue;
  return OVERLAY_DEFAULTS.defaultAvatar;
});
const roomHeight = computed(() => {
  const queryValue = query.roomHeight;
  const parsedValue = typeof queryValue === "string" ? Number(queryValue) : OVERLAY_DEFAULTS.roomHeight;
  if (!Number.isInteger(parsedValue)) return OVERLAY_DEFAULTS.roomHeight;
  return Math.min(OVERLAY_LIMITS.roomHeight.max, Math.max(OVERLAY_LIMITS.roomHeight.min, parsedValue));
});

useHead({
  htmlAttrs: {
    class: "overflow-hidden"
  },
  bodyAttrs: {
    class: "m-0 overflow-hidden",
    style: computed(() => `background-color: ${backgroundColor.value}`)
  }
});
</script>

<template>
  <main>
    <SceneOverlay
      :user="user"
      :tiles="tiles"
      :tile-color="tileColor"
      :chat="chat"
      :max-avatars="maxAvatars"
      :inactive-timeout-minutes="timeout"
      :default-avatar="defaultAvatar"
      :room-height="roomHeight"
    />
  </main>
</template>
