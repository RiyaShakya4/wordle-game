export default function Modal({
  status,
  answer,
  onRestart
}) {
  if (status === "IN_PROGRESS") {
    return null;
  }

  const won = status === "WON";

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>
          {won ? "You got it!" : "Game over"}
        </h2>

        <p>
          {won
            ? "Great work! You found the word."
            : `The correct word was ${answer}.`}
        </p>

        <button
          className="restart-button"
          onClick={onRestart}
        >
          Play again
        </button>
      </div>
    </div>
  );
}