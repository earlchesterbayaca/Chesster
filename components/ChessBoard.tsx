import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { PIECE_ICONS, RANK_ICONS } from "../constants/ChessConstants";

interface ChessBoardProps {
  board: (string | null)[][];
  onSquarePress: (row: number, col: number) => void;
  selectedSquare?: [number, number] | null;
  validMoves?: string[];
  isWhiteTurn?: boolean;
  inCheckSquare?: string;
  lastMove?: { from: [number, number]; to: [number, number] } | null;
}

export default function ChessBoard({
  board,
  onSquarePress,
  selectedSquare,
  validMoves,
  isWhiteTurn = true,
  inCheckSquare,
  lastMove,
}: ChessBoardProps) {
  const screenWidth = Dimensions.get("window").width;
  const boardSize = screenWidth - 40;
  const squareSize = boardSize / 8;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (lastMove) {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0.5,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [lastMove]);

  const renderSquare = (row: number, col: number) => {
    const piece = board[row][col];
    const isLight = (row + col) % 2 === 0;
    const isSelected =
      selectedSquare && selectedSquare[0] === row && selectedSquare[1] === col;

    const squareNotation = String.fromCharCode(97 + col) + (8 - row);
    const isValidMove = validMoves?.includes(squareNotation);

    let backgroundColor = isLight ? "#f0d9b5" : "#b58863";
    if (isValidMove && piece) backgroundColor = "#ff9999";

    const borderStyle =
      inCheckSquare === squareNotation
        ? { borderWidth: 3, borderColor: "red" }
        : isSelected
          ? { borderWidth: 3, borderColor: "#ff0" }
          : {};

    return (
      <TouchableOpacity
        key={`${row}-${col}`}
        style={[
          styles.square,
          { width: squareSize, height: squareSize, backgroundColor },
          borderStyle,
        ]}
        onPress={() => onSquarePress(row, col)}
        activeOpacity={1}
      >
        {isValidMove && (
          <View
            style={{
              width: squareSize * 0.2,
              height: squareSize * 0.2,
              borderRadius: (squareSize * 0.2) / 2,
              backgroundColor: "green",
              position: "absolute",
            }}
          />
        )}

        {piece && (
          <Animated.View
            style={{
              opacity:
                lastMove && lastMove.to[0] === row && lastMove.to[1] === col
                  ? fadeAnim
                  : 1,
            }}
          >
            <Image
              source={PIECE_ICONS[piece]}
              style={[
                styles.piece,
                { width: squareSize * 0.8, height: squareSize * 0.8 },
                !isWhiteTurn ? { transform: [{ rotate: "180deg" }] } : {},
              ]}
              resizeMode="contain"
            />
          </Animated.View>
        )}
      </TouchableOpacity>
    );
  };

  const renderRowWithLabels = (row: (string | null)[], rowIndex: number) => {
    const rankLeft = 8 - rowIndex;
    const rankRight = rowIndex + 1;

    return (
      <View key={rowIndex} style={styles.rowWithLabels}>
        <View
          style={[
            styles.rankLabel,
            { width: squareSize * 0.5, height: squareSize },
          ]}
        >
          <Image
            source={RANK_ICONS[rankLeft]}
            style={styles.rankImage}
            resizeMode="contain"
          />
        </View>
        <View style={styles.row}>
          {row.map((_, colIndex) => renderSquare(rowIndex, colIndex))}
        </View>
        <View
          style={[
            styles.rankLabel,
            { width: squareSize * 0.5, height: squareSize },
          ]}
        >
          <Image
            source={RANK_ICONS[rankRight]}
            style={styles.rankImage}
            resizeMode="contain"
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.boardContainer}>
      {board.map((row, rowIndex) => renderRowWithLabels(row, rowIndex))}
    </View>
  );
}

const styles = StyleSheet.create({
  boardContainer: { alignItems: "center", justifyContent: "center" },
  rowWithLabels: { flexDirection: "row", alignItems: "center" },
  row: { flexDirection: "row" },
  square: {
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: "#000",
  },
  piece: {},
  rankLabel: {
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 5,
  },
  rankImage: { width: "80%", height: "80%" },
});
