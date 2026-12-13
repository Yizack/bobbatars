import type { HabboImageProvider } from "#shared/types/habbo-image-provider";

export function useHabboImageProvider (): HabboImageProvider {
  const config = useRuntimeConfig();
  const provider = config.public.habboImageProvider;
  return provider === "infohabbo" ? "infohabbo" : "habbohistory";
}
