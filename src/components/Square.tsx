// Square.tsx
import React from "react";

interface SquareProps {
    value: string | null;
    onClick: () => void;
    highlight?: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, highlight }) => {
    return (
        <button
            className={`square 
          ${value === "X" ? "x-color" : ""} 
          ${value === "O" ? "o-color" : ""} 
          ${highlight ? "highlight" : ""}`}
            onClick={onClick}
        >
            {value}
        </button>
    );
};

export default Square;
