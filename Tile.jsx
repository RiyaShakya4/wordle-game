export default function Tile({
  letter = "",
  status = "",
  reveal = false
}) {
  const classes = ["tile"];

  if (letter) {
    classes.push("filled");
  }

  if (reveal && status) {
    classes.push(status);
  }

  return (
    <div className={classes.join(" ")}>
      {letter}
    </div>
  );
}