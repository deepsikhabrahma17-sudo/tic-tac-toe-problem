# Tic-Tac-Toe: Minimax Search

**[Open the live Tic-Tac-Toe visualizer](https://deepsikhabrahma17-sudo.github.io/tic-tac-toe-problem/)**

Play Tic-Tac-Toe against another person or a computer that uses minimax.
The same game rules and move selection are implemented in Python and in the
browser.

| Version | Entry point | What it does |
|---|---|---|
| Terminal | [`play.py`](play.py) | Play on a numbered board and optionally inspect the score of each legal move |
| Browser | [`docs/index.html`](docs/index.html) | Play on a clickable board with undo and a green winning line |

## Problem Statement

X and O take turns marking empty squares on a 3 × 3 board. X goes first.
A player wins by marking all three squares in a row, column, or diagonal.
If the board fills without a winner, the game ends in a draw.

## AI Formulation

| Component | Definition |
|---|---|
| State | X's squares, O's squares, and whose turn it is |
| Initial state | Empty board with X to move |
| Legal action | Place the current player's mark in an empty square |
| Terminal state | A winning line or a full board |
| Evaluation | Positive for an X win, negative for an O win, and zero for a draw |

## Algorithm

The program stores each player's squares as a nine-bit integer. A winning
line is detected when all three of its bits are present in a player's mask.

1. If the position is terminal, return its score. A win scores
   `1 + empty squares` for X and the negative of that value for O.
2. Otherwise, evaluate the position resulting from each legal move.
3. X chooses the highest score and O chooses the lowest. Equal scores favor
   the lowest numbered square.
4. Cache each result so positions reached in a different move order can
   reuse the same score.

This scoring prefers a faster win or a later loss when the outcome is the
same. The search can evaluate the entire game from the empty board, so a
player using minimax can guarantee at least a draw against any opponent.

The time and cache space are proportional to the number of reachable
positions on this fixed 3 × 3 board. Each position has at most nine legal
moves, and recursion is at most nine moves deep.

## 1. Terminal Version

Use Python 3.10 or newer. No external packages are required.

```bash
python3 play.py
python3 play.py --mode x
python3 play.py --mode o
python3 play.py --mode two
```

Enter the number of an empty square. Type `?` to compare legal moves and
`q` to leave the game.

If X has squares 1 and 2 and O has squares 4 and 5, the analysis for X is:

```text
3: Win · best score
6: Draw
7: Loss
8: Loss
9: Loss
```

## 2. Browser Version

Use the live link at the top of this README, or open `docs/index.html` in a
modern browser.

- Choose **Two players** or play the computer as **X** or **O**.
- Click an empty square to place your mark. The winning line turns green,
  and the result is announced beside the board.
- **Undo** returns to your previous turn against the computer or reverses one
  move in two-player mode. **New game** resets the board.

## Project Structure

```text
tic-tac-toe-problem/
├── play.py
├── game.py
├── docs/
│   ├── index.html
│   ├── style.css
│   ├── minimax.js
│   └── table.js
└── README.md
```
