const Buttons = () => {
    return (
        <div className="buttons-container">
            <button 
                style={{
                    backgroundColor: "#38BDF8",
                    color: "#13091F"
                }}
                className="start"
            >
            Start</button>
            <button
                style={{
                    backgroundColor: "#334155",
                    color: "#F8FAFC",
                    // border: "2px solid #FF2A85"
                }}
                className="reset"
            >
            Reset</button>
        </div>
    );
}

export default Buttons;