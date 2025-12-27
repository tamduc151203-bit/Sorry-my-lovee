
// Define the shared game states
export enum GameState {
  INTRO,
  MINI_GAME,
  AI_APOLOGY,
  FINAL_DECISION,
  FORGIVEN
}

// Added missing Heart interface for the mini-game
export interface Heart {
  id: number;
  x: number;
  y: number;
  value: string;
  speed: number;
}
