import type { CardId, CardState, GameId, GameState, UserId, UserState } from "../ontology"

export class User {
  static sing: User = new User()

  // state

  users: Map<UserId, UserState> = new Map()

  constructor() { }

  // actions

  async create(user: UserState): Promise<UserId> {
    const userId = crypto.randomUUID();
    this.users.set(userId, user)
    return userId;
  }

  async set(userId: UserId, user: UserState): Promise<void> {
    this.users.set(userId, user);
  }

  // query

  get(userId: UserId): UserState | undefined {
    return this.users.get(userId)
  }

  getAll(): Map<UserId, UserState> { return this.users }
}

export class Card {
  static sing: Card = new Card()

  // state

  cards: Map<CardId, CardState> = new Map()

  constructor() { }

  async create(card: CardState): Promise<CardId> {
    const cardId = crypto.randomUUID();
    this.cards.set(cardId, card)
    return cardId
  }

  async remove(cardId: CardId): Promise<void> {
    this.cards.delete(cardId)
  }

  async set(cardId: CardId, card: CardState): Promise<void> {
    this.cards.set(cardId, card)
  }
}

export class Game {
  static sing: Game = new Game()

  // state

  games: Map<GameId, GameState> = new Map()

  constructor() { }

  // actions

  create(game: GameState): GameId {
    const gameId = crypto.randomUUID();
    this.games.set(gameId, game)
    return gameId
  }

  async remove(gameId: GameId): Promise<void> {
    this.games.delete(gameId)
  }

  async set(gameId: GameId, game: GameState): Promise<void> {
    this.games.set(gameId, game)
  }
}

export class GameMembership {
  static sing: GameMembership = new GameMembership()

  // state

  userGames: Map<UserId, GameId> = new Map()

  constructor() { }

  // actions

  async join(userId: UserId, gameId: GameId): Promise<void> {
    this.userGames.set(userId, gameId)
  }

  async leave(userId: UserId): Promise<void> {
    this.userGames.delete(userId)
  }

  // queries

  isMember(userId: UserId, gameId: GameId): boolean {
    return this.userGames.get(userId) === gameId
  }

  getJoined(userId: UserId): GameId | undefined {
    return this.userGames.get(userId)
  }
}
