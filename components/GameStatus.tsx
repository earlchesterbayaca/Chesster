import React from "react";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "./themed-text";

interface GameStatusProps {
  inCheck: boolean;
  gameOver: boolean;
  winner?: "White" | "Black";
  isStalemate?: boolean;
  isDraw?: boolean;
  isThreefoldRepetition?: boolean;
  isInsufficientMaterial?: boolean;
}

export default function GameStatus({
  inCheck,
  gameOver,
  winner,
  isStalemate,
  isDraw,
  isThreefoldRepetition,
  isInsufficientMaterial,
}: GameStatusProps) {
  return (
    <View style={styles.container}>
      {inCheck && !gameOver && (
        <ThemedText style={[styles.text, styles.warning]}>Check!</ThemedText>
      )}

      {gameOver && winner && (
        <ThemedText style={[styles.text, styles.gameOver]}>
          Checkmate! Winner: {winner}
        </ThemedText>
      )}

      {gameOver && isStalemate && (
        <ThemedText style={[styles.text, styles.gameOver]}>
          Stalemate! It's a draw.
        </ThemedText>
      )}

      {gameOver && isDraw && isThreefoldRepetition && (
        <ThemedText style={[styles.text, styles.gameOver]}>
          Draw by Threefold Repetition!
        </ThemedText>
      )}

      {gameOver && isDraw && isInsufficientMaterial && (
        <ThemedText style={[styles.text, styles.gameOver]}>
          Draw by Insufficient Material!
        </ThemedText>
      )}

      {gameOver &&
        isDraw &&
        !isStalemate &&
        !isThreefoldRepetition &&
        !isInsufficientMaterial && (
          <ThemedText style={[styles.text, styles.gameOver]}>Draw!</ThemedText>
        )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    alignItems: "center",
  },
  text: {
    fontSize: 18,
    marginVertical: 2,
  },
  warning: {
    color: "red",
    fontWeight: "bold",
  },
  gameOver: {
    color: "blue",
    fontWeight: "bold",
  },
});
