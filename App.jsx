import {
  useState,
  useEffect,
  useCallback,
  useMemo
} from "react";

import GameBoard from "./components/GameBoard.jsx";
import Keyboard from "./components/Keyboard.jsx";
import Modal from "./components/Modal.jsx";

import {
  ANSWER_WORDS,
  VALID_GUESSES
} from "./wordList.js";

import "./App.css";

const MAX_GUESSES = 6;
const WORD_LENGTH = 5;

// Check each letter and return its color status.
function evaluateGuess(guess, answer) {
  const result = Array(WORD_LENGTH).fill("absent");
  const remaining = answer.split("");

  // First, find letters in the correct position.
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === answer[i]) {
      result[i] = "correct";
      remaining[i] = null;
    }
  }

  // Next, find letters in the wrong position.
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === "correct") {
      continue;
    }

    const foundIndex = remaining.indexOf(guess[i]);

    if (foundIndex !== -1) {
      result[i] = "present";
      remaining[foundIndex] = null;
    }
  }

  return result;
}

// Select a random answer.
function getRandomAnswer() {
  const index = Math.floor(
    Math.random() * ANSWER_WORDS.length
  );

  return ANSWER_WORDS[index];
}

export default function App() {
  const [solutionWord, setSolutionWord] =
    useState(getRandomAnswer);

  const [currentGuess, setCurrentGuess] =
    useState("");

  const [pastGuesses, setPastGuesses] =
    useState([]);

  const [gameStatus, setGameStatus] =
    useState("IN_PROGRESS");

  const [message, setMessage] =
    useState("");

  // Update the keyboard colors.
  const letterStatuses = useMemo(() => {
    const priority = {
      absent: 1,
      present: 2,
      correct: 3
    };

    const statuses = {};

    pastGuesses.forEach(({ word, result }) => {
      word.split("").forEach((letter, index) => {
        const status = result[index];

        if (
          !statuses[letter] ||
          priority[status] > priority[statuses[letter]]
        ) {
          statuses[letter] = status;
        }
      });
    });

    return statuses;
  }, [pastGuesses]);

  // Submit the current word.
  const submitGuess = useCallback(() => {
    if (gameStatus !== "IN_PROGRESS") {
      return;
    }

    if (currentGuess.length !== WORD_LENGTH) {
      setMessage("Enter a 5-letter word.");
      return;
    }

    if (!VALID_GUESSES.has(currentGuess)) {
      setMessage("That word is not in the word list.");
      return;
    }

    const result = evaluateGuess(
      currentGuess,
      solutionWord
    );

    const nextGuesses = [
      ...pastGuesses,
      {
        word: currentGuess,
        result
      }
    ];

    setPastGuesses(nextGuesses);
    setCurrentGuess("");
    setMessage("");

    // Winning condition.
    if (currentGuess === solutionWord) {
      setGameStatus("WON");
    }

    // Losing condition.
    else if (nextGuesses.length === MAX_GUESSES) {
      setGameStatus("LOST");
    }
  }, [
    currentGuess,
    gameStatus,
    pastGuesses,
    solutionWord
  ]);

  // Handle keyboard input.
  const handleKey = useCallback((key) => {
    if (gameStatus !== "IN_PROGRESS") {
      return;
    }

    setMessage("");

    if (key === "ENTER") {
      submitGuess();
    }

    else if (key === "BACKSPACE") {
      setCurrentGuess((guess) =>
        guess.slice(0, -1)
      );
    }

    else if (/^[A-Z]$/.test(key)) {
      setCurrentGuess((guess) =>
        guess.length < WORD_LENGTH
          ? guess + key
          : guess
      );
    }
  }, [gameStatus, submitGuess]);

  // Listen to physical keyboard events.
  useEffect(() => {
    function onKeyDown(event) {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      if (event.key === "Enter") {
        event.preventDefault();
        handleKey("ENTER");
      }

      else if (event.key === "Backspace") {
        event.preventDefault();
        handleKey("BACKSPACE");
      }

      else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKey(event.key.toUpperCase());
      }
    }

    window.addEventListener(
      "keydown",
      onKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        onKeyDown
      );
    };
  }, [handleKey]);

  // Start a new game.
  function restartGame() {
    setSolutionWord(getRandomAnswer());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="help-mark">?</div>

        <h1>WORDLE</h1>

        <button
          className="new-game"
          onClick={restartGame}
        >
          New game
        </button>
      </header>

      <div className="instructions">
        Guess the 5-letter word in 6 tries.
      </div>

      <div className="color-guide">
        <span>
          <b className="sample correct">A</b>
          Correct spot
        </span>

        <span>
          <b className="sample present">B</b>
          Wrong spot
        </span>

        <span>
          <b className="sample absent">C</b>
          Not in word
        </span>
      </div>

      <div className="game-area">
        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          maxGuesses={MAX_GUESSES}
        />

        <div
          className="message"
          aria-live="polite"
        >
          {message}
        </div>

        <Keyboard
          letterStatuses={letterStatuses}
          onKey={handleKey}
        />
      </div>

      <footer>
        React Wordle | 6 attempts | 5 letters
      </footer>

      <Modal
        status={gameStatus}
        answer={solutionWord}
        onRestart={restartGame}
      />
    </main>
  );
}