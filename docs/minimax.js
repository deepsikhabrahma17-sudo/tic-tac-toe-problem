const LINES = [7, 56, 448, 73, 146, 292, 273, 84];

class Position {
  constructor(x = 0, o = 0, turn = "X") {
    this.x = x;
    this.o = o;
    this.turn = turn;
  }

  wins(player) {
    const marks = player === "X" ? this.x : this.o;
    return LINES.filter(line => (marks & line) === line);
  }

  vacant() {
    const cells = [];
    for (let cell = 0; cell < 9; cell++) {
      if (!((this.x | this.o) & (1 << cell))) cells.push(cell);
    }
    return cells;
  }

  mark(cell) {
    const flag = 1 << cell;
    if (this.x & flag) return "X";
    if (this.o & flag) return "O";
    return "";
  }

  place(cell) {
    const flag = 1 << cell;
    return this.turn === "X" ? new Position(this.x | flag, this.o, "O") :
      new Position(this.x, this.o | flag, "X");
  }
}

class Minimax {
  constructor() {
    this.scores = new Map();
  }

  value(position) {
    const key = (position.x << 10) | (position.o << 1) | Number(position.turn === "O");
    if (this.scores.has(key)) return this.scores.get(key);

    const cells = position.vacant();
    let score;
    if (position.wins("X").length) score = 1 + cells.length;
    else if (position.wins("O").length) score = -1 - cells.length;
    else if (cells.length === 0) score = 0;
    else {
      const pick = position.turn === "X" ? Math.max : Math.min;
      score = pick(...cells.map(cell => this.value(position.place(cell))));
    }
    this.scores.set(key, score);
    return score;
  }

  best(position) {
    const cells = position.vacant();
    return cells.reduce((best, cell) => {
      const score = this.value(position.place(cell));
      const prior = this.value(position.place(best));
      return (position.turn === "X" ? score > prior : score < prior) ? cell : best;
    });
  }
}
