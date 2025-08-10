// =============================================================================
// User
// =============================================================================

import { z } from "astro:schema";

export type UserId = z.infer<typeof UserId>
export const UserId = z.string();

export type UserState = z.infer<typeof UserState>
export const UserState = z.object({
  name: z.string(),
});

export type CardId = z.infer<typeof CardId>
export const CardId = z.string();

// =============================================================================
// Card
// =============================================================================

export type CardState = z.infer<typeof CardState>
export const CardState = z.object({});


export type CardAction = z.infer<typeof CardAction>
export const CardAction = z.object({});

// =============================================================================
// Game
// =============================================================================

export type GameId = z.infer<typeof GameId>
export const GameId = z.string();

export type GameState = z.infer<typeof GameState>
export const GameState = z.object({});

export type GameAction = z.infer<typeof GameAction>
export const GameAction = z.object({});

