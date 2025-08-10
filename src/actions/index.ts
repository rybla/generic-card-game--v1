import { defineAction } from "astro:actions";
import { z } from "astro:schema";

export const server = {
  greet: defineAction({
    input: z.object({ name: z.string() }),
    async handler(input, ctx) {
      return `Hello, ${input.name}`;
    },
  }),
};
