import { ActionError, defineAction } from "astro:actions";
import { z } from "astro:schema";
import { Card, Game, GameMembership, User } from "./impl";
import { CardState, GameState, UserId, UserState } from "../ontology";

export const server = {
  // User

  User_create: defineAction({
    input: z.object({ user: UserState }),
    async handler(input, ctx) {
      const userId = await User.sing.create(input.user);
      ctx.session?.set("userId", userId)
    }
  }),

  User_set: defineAction({
    input: z.object({ userId: z.string(), user: UserState }),
    async handler(input, ctx) {
      return await User.sing.set(input.userId, input.user)
    }
  }),

  User_get: defineAction({
    input: z.object({}),
    async handler(input, ctx) {
      const userId = await ctx?.session?.get("userId");
      if (!userId) throw new ActionError({
        code: "UNAUTHORIZED",
        message: "No userId in session",
      });
      const userState = User.sing.get(userId);
      if (!userState) throw new ActionError({
        code: "NOT_FOUND",
        message: "User not found"
      });
      return userState;
    }
  }),

  User_getAll: defineAction({
    input: z.object({}),
    async handler(input, ctx) {
      return Object.fromEntries(User.sing.getAll())
    }
  }),

  // Card

  Card_create: defineAction({
    input: z.object({ card: CardState }),
    async handler(input, ctx) {
      return await Card.sing.create(input.card)
    }
  }),

  Card_remove: defineAction({
    input: z.object({ cardId: z.string() }),
    async handler(input, ctx) {
      return await Card.sing.remove(input.cardId)
    }
  }),

  Card_set: defineAction({
    input: z.object({ cardId: z.string(), card: CardState }),
    async handler(input, ctx) {
      return await Card.sing.set(input.cardId, input.card)
    }
  }),

  // Game

  Game_create: defineAction({
    input: z.object({ game: GameState }),
    async handler(input, ctx) {
      return await Game.sing.create(input.game)
    }
  }),

  Game_remove: defineAction({
    input: z.object({ gameId: z.string() }),
    async handler(input, ctx) {
      return await Game.sing.remove(input.gameId)
    }
  }),

  Game_set: defineAction({
    input: z.object({ gameId: z.string(), game: GameState }),
    async handler(input, ctx) {
      return await Game.sing.set(input.gameId, input.game)
    }
  }),

  // GameMembership

  GameMembership_join: defineAction({
    input: z.object({ userId: z.string(), gameId: z.string() }),
    async handler(input, ctx) {
      return await GameMembership.sing.join(input.userId, input.gameId)
    }
  }),

  GameMembership_leave: defineAction({
    input: z.object({ userId: z.string() }),
    async handler(input, ctx) {
      return await GameMembership.sing.leave(input.userId)
    }
  }),

  GameMembership_isMember: defineAction({
    input: z.object({ userId: z.string(), gameId: z.string() }),
    async handler(input, ctx) {
      return GameMembership.sing.isMember(input.userId, input.gameId)
    }
  })
}
