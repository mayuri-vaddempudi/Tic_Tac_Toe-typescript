import React from "react";
import Square from "./Square";
import { BoardState, Player } from "../types";

interface BoardProps {
    board: BoardState;
    onClick: (index: number) => void;
    winner: Player | "Draw" | null;
}

const Board: React.FC<BoardProps> = ({ board, onClick, winner }) => {
    return (
        <div className="board-container">
            <div className="board">
                {board.map((_, i) => (
                    <Square
                        key={i}
                        value={board[i]}
                        onClick={() => onClick(i)}
                        highlight={winner !== null && board[i] === winner}
                    />
                ))}
            </div>
        </div>
    );
};

export default Board;
