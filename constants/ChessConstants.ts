// constants/ChessConstants.ts
export const PIECE_ICONS: Record<string, any> = {
  P: require("../assets/images/white.pawn.png"),
  R: require("../assets/images/white.rook.png"),
  N: require("../assets/images/white.horse.png"),
  B: require("../assets/images/white.bishop.png"),
  Q: require("../assets/images/white.queen.png"),
  K: require("../assets/images/white.king.png"),
  p: require("../assets/images/pawn.black.png"),
  r: require("../assets/images/rook.black.png"),
  n: require("../assets/images/horse.black.png"),
  b: require("../assets/images/bishop.black.png"),
  q: require("../assets/images/queen.black.png"),
  k: require("../assets/images/king.black.png"),
};

// New: Rank image mappings for west/east edges
export const RANK_ICONS: Record<number, any> = {
  1: require("../assets/images/white.pawn.png"), // Rank 1
  2: require("../assets/images/white.rook.png"), // Rank 2
  3: require("../assets/images/white.horse.png"), // Rank 3
  4: require("../assets/images/white.bishop.png"), // Rank 4
  5: require("../assets/images/white.queen.png"), // Rank 5
  6: require("../assets/images/white.king.png"), // Rank 6
  7: require("../assets/images/pawn.black.png"), // Rank 7
  8: require("../assets/images/rook.black.png"), // Rank 8
};
