<script setup lang="ts">
const props = defineProps<{
  src: string;
  alt?: string;
  imageRef?: (element: Element | ComponentPublicInstance | null) => void;
  mobilePreview?: boolean;
}>();

const usesInfoHabbo = computed(() => props.src.startsWith("https://infohabbo.com/api/avatarimage/"));
const cropHeightDivisor = computed(() => usesInfoHabbo.value ? 1 : props.mobilePreview ? 544 / 165 : 2);
const initialCropAspectRatio = computed(() => {
  if (usesInfoHabbo.value) return "64 / 110";
  return props.mobilePreview ? "384 / 165" : "192 / 136";
});
const cropAspectRatio = ref(initialCropAspectRatio.value);

watch(initialCropAspectRatio, (aspectRatio) => {
  cropAspectRatio.value = aspectRatio;
});

function updateCropAspectRatio (event: Event) {
  const image = event.currentTarget;
  if (!(image instanceof HTMLImageElement) || image.naturalWidth <= 0 || image.naturalHeight <= 0) return;

  cropAspectRatio.value = `${image.naturalWidth} / ${image.naturalHeight / cropHeightDivisor.value}`;
}
</script>

<template>
  <img
    :ref="props.imageRef"
    :src="props.src"
    :alt="props.alt ?? ''"
    :style="{ aspectRatio: cropAspectRatio }"
    class="object-cover object-bottom"
    @load="updateCropAspectRatio"
  >
</template>
