const ui = Object.fromEntries([...document.querySelectorAll("[id]")].map(element => [element.id, element]));

class GameTable {
  constructor() {
    this.computer = new Minimax();
    this.cells = Array.from({ length: 9 }, (_, cell) => {
      const button = document.createElement("button");
      button.type = "button";
      button.addEventListener("click", () => this.play(cell));
      ui.board.append(button);
      return button;
    });
    this.reset();
  }

  get position() {
    return this.history.at(-1);
  }

  get result() {
    const x = this.position.wins("X");
    if (x.length) return { winner: "X", line: x.reduce((all, line) => all | line, 0) };
    const o = this.position.wins("O");
    if (o.length) return { winner: "O", line: o.reduce((all, line) => all | line, 0) };
    return this.position.vacant().length ? null : { winner: null, line: 0 };
  }

  reset() {
    this.history = [new Position()];
    this.roundStart = ui.mode.value === "O" ? 2 : 1;
    this.computerMove();
    this.render();
  }

  computerMove() {
    if (ui.mode.value === "two" || ui.mode.value === this.position.turn || this.result) return;
    this.history.push(this.position.place(this.computer.best(this.position)));
  }

  play(cell) {
    if (this.result || this.position.mark(cell)) return;
    this.history.push(this.position.place(cell));
    this.computerMove();
    this.render();
  }

  undo() {
    if (this.history.length === this.roundStart) return;
    this.history.pop();
    if (ui.mode.value !== "two" && this.position.turn !== ui.mode.value) this.history.pop();
    this.render();
  }

  render() {
    const result = this.result;
    this.cells.forEach((button, cell) => {
      const mark = this.position.mark(cell);
      button.textContent = mark;
      button.dataset.mark = mark;
      button.disabled = Boolean(mark || result);
      button.classList.toggle("winning", Boolean(result?.line & (1 << cell)));
      button.setAttribute("aria-label", `Square ${cell + 1}, ${mark || "empty"}`);
    });
    ui.status.textContent = result ? (result.winner ? `${result.winner} wins` : "Draw") : `${this.position.turn} to move`;
    ui.undo.disabled = this.history.length <= this.roundStart;
  }
}

const game = new GameTable();
ui.mode.addEventListener("change", () => game.reset());
ui.reset.addEventListener("click", () => game.reset());
ui.undo.addEventListener("click", () => game.undo());
