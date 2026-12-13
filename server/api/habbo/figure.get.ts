import * as z from "zod";
import { withQuery } from "ufo";

const habboFigureResponseSchema = z.object({
  name: z.string().nullable().optional(),
  figureString: z.string().nullable().optional()
});

function getErrorStatusCode (error: unknown) {
  if (typeof error !== "object" || error === null) return undefined;
  if ("statusCode" in error && typeof error.statusCode === "number") return error.statusCode;
  if ("status" in error && typeof error.status === "number") return error.status;
  return undefined;
}

export default defineEventHandler(async (event) => {
  await requireUserSession(event);

  const query = await getValidatedQuery(event, z.object({
    hotel: z.enum(["com", "es"]),
    username: z.string().trim().min(1).max(50)
  }).parse);

  let upstreamResponse: unknown;
  try {
    upstreamResponse = await $fetch(withQuery(`https://www.habbo.${query.hotel}/api/public/users`, {
      name: query.username
    }), {
      timeout: 10000
    });
  }
  catch (error) {
    const notFound = getErrorStatusCode(error) === 404;
    throw createError({
      status: notFound ? 404 : 502,
      message: notFound ? "Habbo user not found." : "Habbo lookup failed."
    });
  }

  const result = habboFigureResponseSchema.safeParse(upstreamResponse);
  if (!result.success) {
    throw createError({
      status: 502,
      message: "Habbo returned an unexpected response."
    });
  }

  const figureString = result.data.figureString?.trim() || undefined;
  if (!figureString) {
    throw createError({
      status: 404,
      message: "No figure was found for this Habbo user."
    });
  }

  return {
    name: result.data.name?.trim() || query.username,
    figureString
  };
});
