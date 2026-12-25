const ScoreBoard = () => {
    return (
        <div className="scoreBoard">
            <div
                style={{
                    backgroundColor: "#0C4A6E",
                    color: "#38BDF8",
                }}
            >
                <h4>X won: </h4>
                <p>0</p>
            </div>

            <div
                style={{
                    backgroundColor: "#334155",
                    color: "#CBD5E1"
                }}
            >
                <h4>Game Drawn: </h4>
                <p>0</p>
            </div>

            <div
                style={{
                    backgroundColor: "#881337",
                    color: "#FB7185"
                }}
            >
                <h4>O won: </h4>
                <p>0</p>
            </div>
        </div>
    );
}

export default ScoreBoard;