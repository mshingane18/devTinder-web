/*
  DevWord Puzzle Data

  Rules:
  - 5 x 5 board
  - Every target word has an explicit path
  - Every path matches its word exactly
  - No two target words share a cell
  - Every path uses adjacent cells
  - 5 levels
  - 2 puzzles per level
*/

const PUZZLES = {
  // =========================================================
  // LEVEL 1 - BEGINNER
  // =========================================================
  1: [
    {
      id: "level-1-puzzle-1",

      board: [
        ["R", "E", "A", "C", "T"],
        ["E", "T", "A", "T", "S"],
        ["H", "O", "O", "K", "S"],
        ["E", "H", "C", "A", "C"],
        ["Q", "U", "E", "R", "Y"],
      ],

      words: [
        {
          word: "REACT",
          path: [0, 1, 2, 3, 4],
        },
        {
          word: "STATE",
          path: [9, 8, 7, 6, 5],
        },
        {
          word: "HOOKS",
          path: [10, 11, 12, 13, 14],
        },
        {
          word: "CACHE",
          path: [19, 18, 17, 16, 15],
        },
        {
          word: "QUERY",
          path: [20, 21, 22, 23, 24],
        },
      ],
    },

    {
      id: "level-1-puzzle-2",

      board: [
        ["X", "U", "D", "E", "R"],
        ["E", "V", "E", "N", "T"],
        ["Y", "A", "R", "R", "A"],
        ["G", "U", "B", "E", "D"],
        ["F", "E", "T", "C", "H"],
      ],

      words: [
        {
          word: "REDUX",
          path: [4, 3, 2, 1, 0],
        },
        {
          word: "EVENT",
          path: [5, 6, 7, 8, 9],
        },
        {
          word: "ARRAY",
          path: [14, 13, 12, 11, 10],
        },
        {
          word: "DEBUG",
          path: [19, 18, 17, 16, 15],
        },
        {
          word: "FETCH",
          path: [20, 21, 22, 23, 24],
        },
      ],
    },
  ],

  // =========================================================
  // LEVEL 2 - INTERMEDIATE
  // =========================================================
  2: [
    {
      id: "level-2-puzzle-1",

      board: [
        ["A", "S", "Y", "N", "C"],
        ["T", "I", "A", "W", "A"],
        ["T", "O", "K", "E", "N"],
        ["D", "U", "O", "L", "C"],
        ["S", "T", "A", "C", "K"],
      ],

      words: [
        {
          word: "ASYNC",
          path: [0, 1, 2, 3, 4],
        },
        {
          word: "AWAIT",
          path: [9, 8, 7, 6, 5],
        },
        {
          word: "TOKEN",
          path: [10, 11, 12, 13, 14],
        },
        {
          word: "CLOUD",
          path: [19, 18, 17, 16, 15],
        },
        {
          word: "STACK",
          path: [20, 21, 22, 23, 24],
        },
      ],
    },

    {
      id: "level-2-puzzle-2",

      board: [
        ["E", "U", "E", "U", "Q"],
        ["C", "L", "A", "S", "S"],
        ["S", "P", "O", "R", "P"],
        ["R", "O", "U", "T", "E"],
        ["S", "E", "P", "Y", "T"],
      ],

      words: [
        {
          word: "QUEUE",
          path: [4, 3, 2, 1, 0],
        },
        {
          word: "CLASS",
          path: [5, 6, 7, 8, 9],
        },
        {
          word: "PROPS",
          path: [14, 13, 12, 11, 10],
        },
        {
          word: "ROUTE",
          path: [15, 16, 17, 18, 19],
        },
        {
          word: "TYPES",
          path: [24, 23, 22, 21, 20],
        },
      ],
    },
  ],

  // =========================================================
  // LEVEL 3 - ADVANCED
  // =========================================================
  3: [
    {
      id: "level-3-puzzle-1",

      board: [
        ["T", "N", "K", "E", "R"],
        ["H", "U", "O", "S", "U"],
        ["D", "E", "L", "C", "I"],
        ["O", "J", "E", "C", "P"],
        ["C", "B", "O", "T", "A"],
      ],

      words: [
        {
          word: "CLOSURE",
          path: [13, 12, 7, 8, 9, 4, 3],
        },
        {
          word: "OBJECT",
          path: [22, 21, 16, 17, 18, 23],
        },
        {
          word: "THUNK",
          path: [0, 5, 6, 1, 2],
        },
        {
          word: "CODE",
          path: [20, 15, 10, 11],
        },
        {
          word: "API",
          path: [24, 19, 14],
        },
      ],
    },

    {
      id: "level-3-puzzle-2",

      board: [
        ["P", "C", "A", "B", "B"],
        ["R", "K", "E", "N", "U"],
        ["O", "M", "E", "D", "G"],
        ["I", "I", "S", "G", "R"],
        ["P", "A", "E", "H", "C"],
      ],

      words: [
        {
          word: "PROMISE",
          path: [0, 5, 10, 11, 16, 17, 12],
        },
        {
          word: "BACKEND",
          path: [3, 2, 1, 6, 7, 8, 13],
        },
        {
          word: "GRAPH",
          path: [18, 19, 24, 23, 22],
        },
        {
          word: "DOM",
          path: [21, 20, 15],
        },
        {
          word: "BUG",
          path: [4, 9, 14],
        },
      ],
    },
  ],

  // =========================================================
  // LEVEL 4 - HARD
  // =========================================================
  4: [
    {
      id: "level-4-puzzle-1",

      board: [
        ["R", "N", "O", "C", "J"],
        ["E", "T", "E", "X", "W"],
        ["D", "U", "R", "T", "T"],
        ["S", "C", "E", "M", "O"],
        ["S", "C", "T", "N", "U"],
      ],

      words: [
        {
          word: "REDUCER",
          path: [0, 5, 10, 11, 16, 17, 12],
        },
        {
          word: "CONTEXT",
          path: [3, 2, 1, 6, 7, 8, 13],
        },
        {
          word: "MOUNT",
          path: [18, 19, 24, 23, 22],
        },
        {
          word: "CSS",
          path: [21, 20, 15],
        },
        {
          word: "JWT",
          path: [4, 9, 14],
        },
      ],
    },

    {
      id: "level-4-puzzle-2",

      board: [
        ["Y", "R", "E", "U", "Q"],
        ["U", "R", "L", "B", "Y"],
        ["D", "N", "E", "I", "R"],
        ["E", "R", "R", "N", "A"],
        ["E", "R", "R", "O", "R"],
      ],

      words: [
        {
          word: "BINARY",
          path: [8, 13, 18, 19, 14, 9],
        },
        {
          word: "RENDER",
          path: [17, 12, 11, 10, 15, 16],
        },
        {
          word: "QUERY",
          path: [4, 3, 2, 1, 0],
        },
        {
          word: "ERROR",
          path: [20, 21, 22, 23, 24],
        },
        {
          word: "URL",
          path: [5, 6, 7],
        },
      ],
    },
  ],

  // =========================================================
  // LEVEL 5 - EXPERT
  // =========================================================
  5: [
    {
      id: "level-5-puzzle-1",

      board: [
        ["E", "H", "C", "A", "C"],
        ["D", "O", "M", "S", "R"],
        ["E", "I", "L", "E", "E"],
        ["N", "T", "C", "R", "V"],
        ["D", "E", "B", "U", "G"],
      ],

      words: [
        {
          word: "SERVER",
          path: [8, 13, 18, 19, 14, 9],
        },
        {
          word: "CLIENT",
          path: [17, 12, 11, 10, 15, 16],
        },
        {
          word: "CACHE",
          path: [4, 3, 2, 1, 0],
        },
        {
          word: "FETCH",
          path: [20, 21, 22, 23, 24],
        },
        {
          word: "DOM",
          path: [5, 6, 7],
        },
      ],
    },

    {
      id: "level-5-puzzle-2",

      board: [
        ["H", "C", "A", "P", "L"],
        ["A", "K", "A", "G", "O"],
        ["N", "D", "R", "E", "G"],
        ["S", "L", "E", "B", "U"],
        ["S", "C", "D", "L", "I"],
      ],

      words: [
        {
          word: "HANDLER",
          path: [0, 5, 10, 11, 16, 17, 12],
        },
        {
          word: "PACKAGE",
          path: [3, 2, 1, 6, 7, 8, 13],
        },
        {
          word: "BUILD",
          path: [18, 19, 24, 23, 22],
        },
        {
          word: "CSS",
          path: [21, 20, 15],
        },
        {
          word: "LOG",
          path: [4, 9, 14],
        },
      ],
    },
  ],
};

// =========================================================
// HELPERS
// =========================================================

const MAX_LEVEL = Math.max(...Object.keys(PUZZLES).map(Number));

const getPuzzlesForLevel = (level) => {
  return PUZZLES[level] ?? [];
};

const getRandomPuzzleForLevel = (level, previousPuzzleId = null) => {
  const puzzles = getPuzzlesForLevel(level);

  if (puzzles.length === 0) {
    return null;
  }

  // If there are multiple puzzles in the level,
  // avoid immediately showing the previous puzzle.
  const availablePuzzles =
    puzzles.length > 1
      ? puzzles.filter((puzzle) => puzzle.id !== previousPuzzleId)
      : puzzles;

  const randomIndex = Math.floor(Math.random() * availablePuzzles.length);

  return availablePuzzles[randomIndex];
};

export { PUZZLES, MAX_LEVEL, getPuzzlesForLevel, getRandomPuzzleForLevel };
