const Cell = ({ value, onSquareClick }) => {
    return (
        <div
            style={{
                color: value === "X" ? "#38BDF8" : "#FB7185"
            }}
            onClick={onSquareClick} className="cell"
        >
        { value }</div>
    );
}

export default Cell;