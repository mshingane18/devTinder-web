import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PUZZLES } from "./data";

const GAME_TIME = 300;

const getRandomPuzzle = (previousId = null) => {
  const availablePuzzles = PUZZLES.filter((puzzle) => puzzle.id !== previousId);

  // If there is only one puzzle, reuse it safely
  if (availablePuzzles.length === 0) {
    return PUZZLES[0];
  }

  return availablePuzzles[Math.floor(Math.random() * availablePuzzles.length)];
};

const getRowCol = (index, size) => ({
  row: Math.floor(index / size),
  col: index % size,
});

const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds,
  ).padStart(2, "0")}`;
};

const isSamePath = (selectedPath, targetPath) => {
  if (selectedPath.length !== targetPath.length) {
    return false;
  }

  // Normal direction
  const normalMatch = selectedPath.every(
    (cell, index) => cell === targetPath[index],
  );

  if (normalMatch) {
    return true;
  }

  // Allow selecting the word backwards
  const reverseMatch = selectedPath.every(
    (cell, index) => cell === targetPath[targetPath.length - 1 - index],
  );

  return reverseMatch;
};

const DevWordGame = ({ onClose }) => {
  const [gameState, setGameState] = useState("idle");
  const [puzzle, setPuzzle] = useState(() => getRandomPuzzle());

  const [selectedCells, setSelectedCells] = useState([]);

  /*
    Store all cells that belong to correctly solved words.

    Example:
    {
      REACT: [0, 1, 2, 3, 4],
      NODE: [6, 7, 8, 9]
    }
  */
  const [solvedWords, setSolvedWords] = useState({});

  const [message, setMessage] = useState("");

  const [elapsedTime, setElapsedTime] = useState(0);

  const [score, setScore] = useState(0);

  const [isDragging, setIsDragging] = useState(false);

  const dragStartedRef = useRef(false);

  const boardSize = puzzle.board.length;

  /*
    All cells that have already been used
    by correctly solved words.
  */
  const lockedCells = useMemo(() => {
    return new Set(Object.values(solvedWords).flat());
  }, [solvedWords]);

  /*
    Current word being selected.
  */
  const currentWord = useMemo(() => {
    return selectedCells
      .map((index) => {
        const { row, col } = getRowCol(index, boardSize);

        return puzzle.board[row][col];
      })
      .join("");
  }, [selectedCells, puzzle, boardSize]);

  /*
    Start timer only when the game starts.
  */
  useEffect(() => {
    if (gameState !== "playing") {
      return;
    }

    const timer = setInterval(() => {
      setElapsedTime((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  /*
    Finish automatically when all words
    have been discovered.
  */
  useEffect(() => {
    if (
      gameState === "playing" &&
      Object.keys(solvedWords).length === puzzle.words.length
    ) {
      setGameState("finished");
      setIsDragging(false);
      setSelectedCells([]);
    }
  }, [solvedWords, puzzle.words.length, gameState]);

  /*
    START GAME
  */
  const startGame = () => {
    const nextPuzzle = getRandomPuzzle();

    setPuzzle(nextPuzzle);
    setSelectedCells([]);
    setSolvedWords({});
    setMessage("");
    setElapsedTime(0);
    setScore(0);
    setIsDragging(false);
    dragStartedRef.current = false;

    setGameState("playing");
  };

  const finishGame = () => {
    setGameState("idle");
    setSelectedCells([]);
    setSolvedWords({});
    setMessage("");
    setElapsedTime(0);
    setScore(0);
    setIsDragging(false);
    dragStartedRef.current = false;
  };

  const startNewPuzzle = () => {
    const nextPuzzle = getRandomPuzzle(puzzle.id);

    setPuzzle(nextPuzzle);
    setSelectedCells([]);
    setSolvedWords({});
    setMessage("");
    setElapsedTime(0);
    setScore(0);
    setIsDragging(false);
    dragStartedRef.current = false;

    setGameState("playing");
  };
  /*
    Start selecting letters.
  */
  const handlePointerDown = (event, index) => {
    if (gameState !== "playing") return;

    /*
      A solved cell can never be selected again.
    */
    if (lockedCells.has(index)) {
      return;
    }

    event.preventDefault();

    dragStartedRef.current = true;

    setIsDragging(true);
    setMessage("");

    setSelectedCells([index]);
  };

  /*
    Continue selecting letters.
  */
  const handlePointerMove = (event) => {
    if (!isDragging || gameState !== "playing" || !dragStartedRef.current) {
      return;
    }

    const element = document.elementFromPoint(event.clientX, event.clientY);

    const cell = element?.closest("[data-cell-index]");

    if (!cell) return;

    const index = Number(cell.dataset.cellIndex);

    // Ignore invalid / blocked cells
    if (Number.isNaN(index) || puzzle.board.flat()[index] === null) {
      return;
    }

    // Solved cells cannot be selected again
    if (lockedCells.has(index)) {
      return;
    }

    setSelectedCells((previous) => {
      if (previous.length === 0) {
        return [index];
      }

      // Don't select the same cell twice
      if (previous.includes(index)) {
        return previous;
      }

      return [...previous, index];
    });
  };

  /*
    Finish selecting current word.
  */
  const handlePointerUp = () => {
    if (!isDragging) return;

    setIsDragging(false);
    dragStartedRef.current = false;

    if (selectedCells.length === 0) {
      return;
    }

    /*
     * Find a word whose predefined path
     * matches the selected cells.
     */
    const matchedWord = puzzle.words.find((item) =>
      isSamePath(selectedCells, item.path),
    );

    /*
     * No matching word.
     */
    if (!matchedWord) {
      setMessage("Not a target word");
      setSelectedCells([]);
      return;
    }

    /*
     * Word already solved.
     */
    if (solvedWords[matchedWord.word]) {
      setMessage("You already found this word.");
      setSelectedCells([]);
      return;
    }

    /*
     * Correct word.
     */
    const points = matchedWord.word.length * 10;

    setSolvedWords((previous) => ({
      ...previous,
      [matchedWord.word]: [...selectedCells],
    }));

    setScore((previous) => previous + points);

    setMessage(`✓ ${matchedWord.word} +${points}`);

    setSelectedCells([]);
  };

  /*
    Get the solved word that owns a cell.
  */
  const getSolvedWordForCell = (index) => {
    return Object.entries(solvedWords).find(([, cells]) =>
      cells.includes(index),
    )?.[0];
  };

  /*
    Different color for each solved word.
  */
  const solvedColors = [
    "bg-primary text-primary-content",
    "bg-secondary text-secondary-content",
    "bg-accent text-accent-content",
    "bg-success text-success-content",
    "bg-warning text-warning-content",
    "bg-info text-info-content",
  ];

  const getCellClass = (index) => {
    /*
      Correctly solved cells stay permanently colored.
    */
    const solvedWord = getSolvedWordForCell(index);

    if (solvedWord) {
      const wordIndex = Object.keys(solvedWords).indexOf(solvedWord);

      return `${
        solvedColors[wordIndex % solvedColors.length]
      } scale-[1.02] shadow-md`;
    }

    /*
      Currently selected cells.
    */
    if (selectedCells.includes(index)) {
      return "bg-primary text-primary-content scale-105 shadow-lg";
    }

    return "bg-base-200 text-base-content hover:bg-primary/10";
  };

  /*
    -------------------------
    START SCREEN
    -------------------------
  */
  if (gameState === "idle") {
    return (
      <section className="w-full rounded-2xl border border-base-content/10 bg-base-100 p-6 text-center shadow-xl sm:p-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-3xl">
          🧩
        </div>

        <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          DevWord
        </p>

        <h2 className="mt-2 text-2xl font-bold text-base-content">
          Find the hidden words
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-base-content/60">
          Find developer-related words by connecting adjacent letters. Some
          surprise words are mixed in too.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <span className="badge badge-outline">🧠 Logic</span>

          <span className="badge badge-outline">💻 Developer words</span>

          <span className="badge badge-outline">⏱️ Timed</span>
        </div>

        <button
          type="button"
          onClick={startGame}
          className="btn btn-primary mt-7 px-8"
        >
          🧩 Start Game
        </button>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost mt-2 block mx-auto"
          >
            Back
          </button>
        )}
      </section>
    );
  }

  /*
    -------------------------
    FINISHED SCREEN
    -------------------------
  */
  if (gameState === "finished") {
    return (
      <section className="w-full rounded-2xl border border-base-content/10 bg-base-100 p-6 text-center shadow-xl sm:p-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-3xl">
          🎉
        </div>

        <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-success">
          Puzzle completed
        </p>

        <h2 className="mt-2 text-2xl font-bold text-base-content">
          Nice work!
        </h2>

        <p className="mt-2 text-sm text-base-content/60">
          You found all {puzzle.words.length} words.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-base-200 p-4">
            <p className="text-xs text-base-content/60">Solve time</p>

            <p className="mt-1 text-2xl font-bold text-primary">
              {formatTime(elapsedTime)}
            </p>
          </div>

          <div className="rounded-xl bg-base-200 p-4">
            <p className="text-xs text-base-content/60">Score</p>

            <p className="mt-1 text-2xl font-bold text-primary">{score}</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-3 text-sm font-semibold">Words found</p>

          <div className="flex flex-wrap justify-center gap-2">
            {Object.keys(solvedWords).map((word, index) => (
              <span
                key={word}
                className={`badge px-3 py-3 ${
                  solvedColors[index % solvedColors.length]
                }`}
              >
                ✓ {word}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={startGame} className="btn btn-primary">
            Play Again
          </button>

          {onClose && (
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Back to Feed
            </button>
          )}
        </div>
      </section>
    );
  }

  /*
    -------------------------
    PLAYING SCREEN
    -------------------------
  */
  return (
    <section
      className="w-full rounded-2xl border border-base-content/10 bg-base-100 p-4 shadow-xl sm:p-6"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            🧩 DevWord
          </p>

          <h2 className="mt-1 text-xl font-bold text-base-content">
            Find the hidden words
          </h2>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost btn-sm"
            aria-label="Close game"
          >
            ✕
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-base-200 p-3 text-center">
          <p className="text-xs text-base-content/60">Time</p>

          <p className="mt-1 text-lg font-bold text-base-content">
            {formatTime(elapsedTime)}
          </p>
        </div>

        <div className="rounded-xl bg-base-200 p-3 text-center">
          <p className="text-xs text-base-content/60">Score</p>

          <p className="mt-1 text-lg font-bold text-primary">{score}</p>
        </div>

        <div className="rounded-xl bg-base-200 p-3 text-center">
          <p className="text-xs text-base-content/60">Found</p>

          <p className="mt-1 text-lg font-bold text-base-content">
            {Object.keys(solvedWords).length}/{puzzle.words.length}
          </p>
        </div>
      </div>

      {/* Instructions */}
      <p className="mt-4 text-center text-xs leading-5 text-base-content/60">
        Drag across the letters to find hidden words.
        <br />
        Solved letters cannot be selected again.
      </p>

      {/* Current word */}
      <div className="mt-4 flex min-h-10 items-center justify-center">
        {currentWord ? (
          <span className="rounded-lg bg-primary/10 px-4 py-2 text-lg font-bold tracking-widest text-primary">
            {currentWord}
          </span>
        ) : (
          <span className="text-sm text-base-content/40">
            Start dragging letters
          </span>
        )}
      </div>

      {/* Board */}
      <div
        className="mx-auto mt-4 grid w-full max-w-[360px] select-none gap-2"
        style={{
          gridTemplateColumns: `repeat(${boardSize}, minmax(0, 1fr))`,
          touchAction: "none",
        }}
      >
        {puzzle.board.flat().map((letter, index) => {
          const solvedWord = getSolvedWordForCell(index);

          // Blocked cell
          if (letter === null) {
            return (
              <div
                key={`${puzzle.id}-${index}`}
                className="aspect-square rounded-xl bg-base-300/70"
                aria-hidden="true"
              />
            );
          }

          return (
            <button
              key={`${puzzle.id}-${index}`}
              type="button"
              data-cell-index={index}
              disabled={Boolean(solvedWord)}
              className={`aspect-square rounded-xl border border-base-content/10 text-xl font-bold transition-all duration-150 sm:text-2xl ${getCellClass(
                index,
              )} ${solvedWord ? "cursor-not-allowed" : "cursor-pointer"}`}
              onPointerDown={(event) => handlePointerDown(event, index)}
              aria-label={
                solvedWord
                  ? `${letter}, already solved as ${solvedWord}`
                  : `Letter ${letter}`
              }
            >
              {letter}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      <div className="mt-4 min-h-6 text-center">
        {message && (
          <p
            className={`text-sm font-semibold ${
              message.startsWith("✓") ? "text-success" : "text-base-content/60"
            }`}
          >
            {message}
          </p>
        )}
      </div>

      {/* Found words */}
      <div className="mt-3">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-base-content/50">
          Found words
        </p>

        <div className="flex min-h-8 flex-wrap gap-2">
          {Object.keys(solvedWords).map((word, index) => (
            <span
              key={word}
              className={`badge px-3 py-3 ${
                solvedColors[index % solvedColors.length]
              }`}
            >
              ✓ {word}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={startNewPuzzle}
          className="btn btn-primary btn-sm"
        >
          🧩 Try Another Puzzle
        </button>

        <button
          type="button"
          onClick={finishGame}
          className="btn btn-ghost btn-sm"
        >
          Finish Game
        </button>
      </div>
    </section>
  );
};

export default DevWordGame;
