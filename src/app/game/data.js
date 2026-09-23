/*
  Developer-focused word puzzles.
  Around 70% developer words + 30% general words.
*/
const PUZZLES = [
  {
    id: 1,
    board: [
      ["R", "E", "A", "C", "T"],
      [null, "N", "O", "D", "E"],
      ["S", "T", "A", "T", "E"],
      ["G", "I", "T", null, null],
      ["H", "O", "O", "K", "S"],
    ],
    words: [
      {
        word: "REACT",
        path: [0, 1, 2, 3, 4],
      },
      {
        word: "NODE",
        path: [6, 7, 8, 9],
      },
      {
        word: "STATE",
        path: [10, 11, 12, 13, 14],
      },
      {
        word: "GIT",
        path: [15, 16, 17],
      },
      {
        word: "HOOKS",
        path: [20, 21, 22, 23, 24],
      },
    ],
  },

  {
    id: 2,
    board: [
      ["C", "O", "D", "E", null],
      ["R", "E", "D", "U", "X"],
      [null, "A", "P", "I", null],
      ["V", "I", "T", "E", "S"],
      ["H", "T", "M", "L", null],
    ],
    words: [
      {
        word: "CODE",
        path: [0, 1, 2, 3],
      },
      {
        word: "REDUX",
        path: [5, 6, 7, 8, 9],
      },
      {
        word: "API",
        path: [11, 12, 13],
      },
      {
        word: "VITE",
        path: [15, 16, 17, 18],
      },
      {
        word: "HTML",
        path: [20, 21, 22, 23],
      },
    ],
  },
];

export { PUZZLES };
