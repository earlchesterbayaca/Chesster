import { Chess, Square } from "chess.js";
import React, { useEffect, useRef, useState } from "react";
import {
  Button,
  DeviceEventEmitter,
  Image,
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import ChessBoard from "../../components/ChessBoard";
import GameStatus from "../../components/GameStatus";
import { ThemedText } from "../../components/themed-text";
import { PIECE_ICONS } from "../../constants/ChessConstants";

export default function HomeScreen() {
  const chessRef = useRef(new Chess());
  const [board, setBoard] = useState<(string | null)[][]>([]);
  const [selectedSquare, setSelectedSquare] = useState<[number, number] | null>(
    null,
  );
  const [validMoves, setValidMoves] = useState<string[]>([]);
  const [isWhiteTurn, setIsWhiteTurn] = useState(true);
  const [lastMove, setLastMove] = useState<{
    from: [number, number];
    to: [number, number];
  } | null>(null);
  const [moveHistory, setMoveHistory] = useState<string[]>([]);
  const [undoneMoves, setUndoneMoves] = useState<any[]>([]);
  const [promotionModalVisible, setPromotionModalVisible] = useState(false);
  const [pendingMove, setPendingMove] = useState<{
    from: Square;
    to: Square;
  } | null>(null);
  const [whiteTime, setWhiteTime] = useState(600);
  const [blackTime, setBlackTime] = useState(600);
  const [timerActive, setTimerActive] = useState(false);

  const updateBoard = () => {
    setBoard(
      chessRef.current
        .board()
        .map((row) =>
          row.map((cell) =>
            cell
              ? cell.color === "w"
                ? cell.type.toUpperCase()
                : cell.type
              : null,
          ),
        ),
    );
  };

  useEffect(() => {
    updateBoard();

    const resetListener = DeviceEventEmitter.addListener(
      "RESET_GAME",
      resetGame,
    );

    return () => {
      resetListener.remove();
    };
  }, []);

  // Timer logic
  useEffect(() => {
    let interval: number | null = null;
    if (timerActive && !chessRef.current.game_over()) {
      interval = setInterval(() => {
        if (isWhiteTurn) {
          setWhiteTime((prev) => {
            if (prev <= 1) {
              return 0;
            }
            return prev - 1;
          });
        } else {
          setBlackTime((prev) => {
            if (prev <= 1) {
              return 0;
            }
            return prev - 1;
          });
        }
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval as any);
    };
  }, [timerActive, isWhiteTurn]);

  const handleSquarePress = (row: number, col: number) => {
    const piece = board[row]?.[col];
    const square = (String.fromCharCode(97 + col) + (8 - row)) as Square;

    if (
      piece &&
      ((chessRef.current.turn() === "w" && piece === piece.toUpperCase()) ||
        (chessRef.current.turn() === "b" && piece === piece.toLowerCase()))
    ) {
      setSelectedSquare([row, col]);
      const moves = chessRef.current.moves({ square, verbose: true });
      setValidMoves(moves.map((m) => m.to));
    } else if (selectedSquare) {
      const from = (String.fromCharCode(97 + selectedSquare[1]) +
        (8 - selectedSquare[0])) as Square;
      const to = square;
      const move = chessRef.current.move({ from, to, promotion: "q" });

      if (move && move.flags.includes("p")) {
        chessRef.current.undo();
        setPendingMove({ from, to });
        setPromotionModalVisible(true);
        return;
      }

      if (move) {
        updateBoard();
        setLastMove({ from: selectedSquare, to: [row, col] });
        setSelectedSquare(null);
        setValidMoves([]);
        setIsWhiteTurn(chessRef.current.turn() === "w");
        setMoveHistory((prev) => [...prev, move.san]);
        setUndoneMoves([]);
        if (!timerActive) setTimerActive(true);
      } else {
        setSelectedSquare(null);
        setValidMoves([]);
      }
    }
  };

  const confirmPromotion = (piece: "q" | "r" | "b" | "n") => {
    if (pendingMove) {
      const move = chessRef.current.move({ ...pendingMove, promotion: piece });
      if (move) {
        updateBoard();
        setLastMove({
          from: [
            8 - parseInt(pendingMove.from[1]),
            pendingMove.from.charCodeAt(0) - 97,
          ],
          to: [
            8 - parseInt(pendingMove.to[1]),
            pendingMove.from.charCodeAt(0) - 97,
          ],
        });
        setSelectedSquare(null);
        setValidMoves([]);
        setIsWhiteTurn(chessRef.current.turn() === "w");
        setMoveHistory((prev) => [...prev, move.san]);
        setUndoneMoves([]);
      }
    }
    setPromotionModalVisible(false);
    setPendingMove(null);
  };

  const undoMove = () => {
    const undoneMove = chessRef.current.undo();
    if (undoneMove) {
      updateBoard();
      setSelectedSquare(null);
      setValidMoves([]);
      setIsWhiteTurn(chessRef.current.turn() === "w");
      setMoveHistory((prev) => prev.slice(0, -1));
      setUndoneMoves((prev) => [...prev, undoneMove]);
    }
  };

  const redoMove = () => {
    if (undoneMoves.length > 0) {
      const move = undoneMoves.pop();
      chessRef.current.move(move);
      updateBoard();
      setIsWhiteTurn(chessRef.current.turn() === "w");
      setMoveHistory((prev) => [...prev, move.san]);
    }
  };

  const resetGame = () => {
    chessRef.current.reset();
    updateBoard();
    setSelectedSquare(null);
    setValidMoves([]);
    setIsWhiteTurn(true);
    setLastMove(null);
    setMoveHistory([]);
    setUndoneMoves([]);
    setPromotionModalVisible(false);
    setPendingMove(null);
    setWhiteTime(600);
    setBlackTime(600);
    setTimerActive(false);
  };

  const inCheck = chessRef.current.in_check();
  const gameOver = chessRef.current.game_over();
  const winner =
    gameOver && chessRef.current.in_checkmate()
      ? chessRef.current.turn() === "w"
        ? "Black"
        : "White"
      : undefined;
  const isStalemate = chessRef.current.in_stalemate();
  const isDraw = chessRef.current.in_draw();
  const isThreefoldRepetition = chessRef.current.in_threefold_repetition();
  const isInsufficientMaterial = chessRef.current.insufficient_material();

  return (
    <ImageBackground
      source={require("../../assets/images/terterwow.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <ThemedText>
            White: {Math.floor(whiteTime / 60)}:
            {(whiteTime % 60).toString().padStart(2, "0")}
          </ThemedText>
          <ThemedText>
            Black: {Math.floor(blackTime / 60)}:
            {(blackTime % 60).toString().padStart(2, "0")}
          </ThemedText>
        </View>
        <GameStatus
          inCheck={inCheck}
          gameOver={gameOver}
          winner={winner}
          isStalemate={isStalemate}
          isDraw={isDraw}
          isThreefoldRepetition={isThreefoldRepetition}
          isInsufficientMaterial={isInsufficientMaterial}
        />

        <ChessBoard
          board={board}
          onSquarePress={handleSquarePress}
          selectedSquare={selectedSquare}
          validMoves={validMoves}
          isWhiteTurn={isWhiteTurn}
          lastMove={lastMove}
        />

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            marginTop: 10,
          }}
        >
          <Button
            title="Undo"
            onPress={undoMove}
            disabled={moveHistory.length === 0}
          />
          <Button
            title="Redo"
            onPress={redoMove}
            disabled={undoneMoves.length === 0}
          />
        </View>

        <Modal
          visible={promotionModalVisible}
          transparent
          animationType="slide"
        >
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(0,0,0,0.5)",
            }}
          >
            <View
              style={{
                backgroundColor: "white",
                padding: 20,
                borderRadius: 10,
              }}
            >
              <ThemedText>Choose promotion piece:</ThemedText>
              <View style={{ flexDirection: "row" }}>
                {["q", "r", "b", "n"].map((piece) => (
                  <TouchableOpacity
                    key={piece}
                    onPress={() =>
                      confirmPromotion(piece as "q" | "r" | "b" | "n")
                    }
                  >
                    <Image
                      source={
                        PIECE_ICONS[
                          chessRef.current.turn() === "w"
                            ? piece.toUpperCase()
                            : piece
                        ]
                      }
                      style={{ width: 50, height: 50 }}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
});
