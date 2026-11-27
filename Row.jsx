import Tile from "./Tile.jsx";

export default function Row({
  guess = "",
  result = [],
  isCurrent = false,
  currentGuess = ""
}) {
  const letters = isCurrent
    ? currentGuess.split("")
    : guess.split("");

  return (
    <div className="row">
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={letters[index] || ""}
          status={result[index] || ""}
          reveal={!isCurrent}
        />
      ))}
    </div>
  );
}