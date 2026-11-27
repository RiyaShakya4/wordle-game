const KEY_ROWS = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM"
];

export default function Keyboard({
  letterStatuses,
  onKey
}) {
  return (
    <div className="keyboard">
      {KEY_ROWS.map((row, rowIndex) => (
        <div className="key-row" key={rowIndex}>
          {rowIndex === 2 && (
            <button
              className="key wide"
              onClick={() => onKey("ENTER")}
            >
              ENTER
            </button>
          )}

          {row.split("").map((letter) => (
            <button
              key={letter}
              className={`key ${
                letterStatuses[letter] || ""
              }`}
              onClick={() => onKey(letter)}
            >
              {letter}
            </button>
          ))}

          {rowIndex === 2 && (
            <button
              className="key wide"
              onClick={() => onKey("BACKSPACE")}
            >
              ⌫
            </button>
          )}
        </div>
      ))}
    </div>
  );
}