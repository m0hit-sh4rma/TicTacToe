import { useState } from 'react';
import Cells from './Cells.jsx';
import Welcome from './Welcome.jsx';
import RestartReset from './RestartReset.jsx';
import Status from './Status.jsx';
import ScoreBoard from './ScoreBoard.jsx';

const Box = () => {
    const [xIsNext, setXIsNext] = useState(true);
    const [squares, setSquares] = useState(Array(9).fill(null));

    function handleClick(i) {
        if (squares[i]) {
            alert("already filled");
            return;
        }

        const winner = calculateWinner(squares);

        if (winner) {
            alert(winner + " already won !!!");
            return;
        }

        const nextSquare = squares.slice();

        if (xIsNext) {
            nextSquare[i] = "X";
        }
        else {
            nextSquare[i] = "O";
        }

        setXIsNext(!xIsNext);
        setSquares(nextSquare);
    }

    return (
        <div className="outer">
            <Welcome />
            <ScoreBoard />
            <Status whoWon={calculateWinner(squares)} isXNext={xIsNext} />
            <div className="board">
                <div className="board-row">
                    <Cells onSquareClick={() => handleClick(0)} value={squares[0]} />
                    <Cells onSquareClick={() => handleClick(1)} value={squares[1]} />
                    <Cells onSquareClick={() => handleClick(2)} value={squares[2]} />
                </div>

                <div className="board-row">
                    <Cells onSquareClick={() => handleClick(3)} value={squares[3]} />
                    <Cells onSquareClick={() => handleClick(4)} value={squares[4]} />
                    <Cells onSquareClick={() => handleClick(5)} value={squares[5]} />
                </div>

                <div className="board-row">
                    <Cells onSquareClick={() => handleClick(6)} value={squares[6]} />
                    <Cells onSquareClick={() => handleClick(7)} value={squares[7]} />
                    <Cells onSquareClick={() => handleClick(8)} value={squares[8]} />
                </div>
            </div>
            <RestartReset />
        </div>
    );
}

function calculateWinner(squares) {
    const winningLines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let i = 0; i < winningLines.length; i++) {
        const [a, b, c] = winningLines[i];

        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    return null;
}

export default Box;