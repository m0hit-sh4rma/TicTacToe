const Status = ({ whoWon, isXNext }) => {
    let message;

    if (whoWon) {
        message = `${whoWon} has won the game!!`;
    }
    else if (isXNext) {
        message = "X's turn";
    }
    else {
        message = "O's turn";
    }

    return (
        <div className="status">
            <p>{message}</p>
        </div>
    );
}

export default Status;