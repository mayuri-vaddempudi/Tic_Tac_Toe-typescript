import React, { useState, useEffect } from "react";
import Board from "./components/Board";
import { Player, BoardState } from "./types";
import "./App.css";

const App: React.FC = () => {
  // ------------------ STATES ------------------
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [winner, setWinner] = useState<Player | "Draw" | null>(null);

  const [menu, setMenu] = useState<"main" | "game">("main");
  const [playerMode, setPlayerMode] = useState<"1p" | "2p">("2p");

  // ------------------ EFFECTS ------------------
  useEffect(() => {
    if (winner === "Draw") {
      document.body.classList.add("draw-background");
      triggerDrawEffect();
    } else {
      document.body.classList.remove("draw-background");
    }
  }, [winner]);

  // ------------------ GAME LOGIC ------------------
  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const result = calculateWinner(newBoard);
    if (result) {
      setWinner(result);
      return;
    }

    if (playerMode === "2p") {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    } else {
      // AI moves
      setCurrentPlayer("O");
      setTimeout(() => {
        const aiMove = getAiMove(newBoard);
        if (aiMove === -1) return;

        const updatedBoard = [...newBoard];
        updatedBoard[aiMove] = "O";
        setBoard(updatedBoard);

        const resultAI = calculateWinner(updatedBoard);
        if (resultAI) {
          setWinner(resultAI);
        } else {
          setCurrentPlayer("X");
        }
      }, 500);
    }
  };

  const handleRestart = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
    resetEffects();
  };

  const handleStart = () => {
    handleRestart();
    setMenu("game");
  };

  // ------------------ EFFECT & CLEANUP ------------------
  const resetEffects = () => {
    document.body.classList.remove(
      "win-background",
      "lose-flash",
      "shake",
      "lose-red-glow",
      "draw-background"
    );
    document.querySelectorAll(".confetti, .star, .heart, .draw-star").forEach(el => el.remove());
  };

  const triggerDrawEffect = () => {
    const container = document.body;
    for (let i = 0; i < 25; i++) {
      const star = document.createElement("div");
      star.className = "draw-star";
      container.appendChild(star);

      const size = Math.random() * 8 + 4;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = Math.random() * 100 + "vw";
      star.style.animationDuration = Math.random() * 2 + 2 + "s";

      setTimeout(() => star.remove(), 3000);
    }
  };

  const getAiMove = (board: BoardState): number => {
    const available = board
      .map((val, idx) => (val === null ? idx : null))
      .filter((val): val is number => val !== null);

    if (available.length === 0) return -1;
    return available[Math.floor(Math.random() * available.length)];
  };

  // ------------------ WINNER CHECK ------------------
  const calculateWinner = (board: BoardState): Player | "Draw" | null => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let [a, b, c] of lines) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }

    if (board.every((square) => square !== null)) return "Draw";
    return null;
  };

  // ------------------ JSX ------------------
  return (
    <div className="App">
      <header>
        <h1>Tic Tac Toe</h1>
      </header>

      {/* ---------- MAIN MENU ---------- */}
      {menu === "main" && (
        <main className="menu-container">
          <div className="rules-box">
            <h2>📘 Game Rules</h2>
            <p>
              Player X always starts the game.<br />
              Players take turns marking empty squares.<br />
              First to get 3 in a row wins (horizontal, vertical, diagonal).<br />
              If the board fills with no winner → Game is a Draw.<br />
              You can choose 1 Player or 2 Player mode.
            </p>
          </div>

          <div className="mode-selector">
            <button
              className={`mode-btn ${playerMode === "1p" ? "active" : ""}`}
              onClick={() => setPlayerMode("1p")}
            >
              1 Player
            </button>
            <button
              className={`mode-btn ${playerMode === "2p" ? "active" : ""}`}
              onClick={() => setPlayerMode("2p")}
            >
              2 Players
            </button>
          </div>

          <button className="start-btn neon-btn" onClick={handleStart}>
            ▶ Start Game
          </button>
        </main>
      )}

      {/* ---------- GAME SCREEN ---------- */}
      {menu === "game" && (
        <main>
          <div className="status">
            {winner === "Draw"
              ? "Game Draw!"
              : winner
                ? `Winner: ${winner}`
                : `Turn: ${currentPlayer}`}
          </div>

          <Board board={board} onClick={handleClick} winner={winner} />

          <button className="restart-btn" onClick={handleRestart}>
            Restart Game
          </button>

          <button
            className="back-btn"
            onClick={() => {
              resetEffects();
              handleRestart();
              setMenu("main");
            }}
          >
            Back to Menu
          </button>
        </main>
      )}

      <footer>
        <p>&copy; 2025 Mayuri's Tic Tac Toe</p>
      </footer>
    </div>
  );
};

export default App;
