import Row from "./Row.jsx";

export default function GameBoard({
  pastGuesses,
  currentGuess,
  maxGuesses = 6
}) {
  return (
    <section className="board">
      {Array.from({ length: maxGuesses }, (_, index) => {
        const past = pastGuesses[index];

        const current =
          index === pastGuesses.length;

        return (
          <Row
            key={index}
            guess={past?.word || ""}
            result={past?.result || []}
            isCurrent={current}
            currentGuess={currentGuess}
          />
        );
      })}
    </section>
  );
}