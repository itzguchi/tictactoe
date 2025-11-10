import './night-mode.js'

let gg = false
let moves = 0

const cells = document.querySelectorAll('div')

const colors = ['blue', 'red']

// Colored version

cells.forEach((cell, i) => {

  cell.setAttribute('number', i)

  cell.addEventListener('click', () => {
    playerTurn(cell)
  })
})

function playerTurn(cell) {
  if (gg) return

  const color = colors[0]

  // We check if the square is empty
  if (!colors.some(color => cell.classList.contains(color))) {
    cell.classList.add(color)

    moves++

    checkWin(color)
    checkDraw()
    aiTurn()
  }
}

function aiTurn() {

  if (gg) return

  const color = colors[1]

  const emptyCells = Array.from(cells).filter(cell => !colors.some(color => cell.classList.contains(color)))
  const targetedCell = emptyCells[Math.floor(Math.random() * emptyCells.length)]
  targetedCell.classList.add(color)
  moves++

  checkWin(color)
  checkDraw()
}

function checkWin(color) {
  const conditions = [
    [cells[0], cells[1], cells[2]].every(cell => cell.classList.contains(color)),
    [cells[3], cells[4], cells[5]].every(cell => cell.classList.contains(color)),
    [cells[6], cells[7], cells[8]].every(cell => cell.classList.contains(color)),
    [cells[0], cells[3], cells[6]].every(cell => cell.classList.contains(color)),
    [cells[1], cells[4], cells[7]].every(cell => cell.classList.contains(color)),
    [cells[2], cells[5], cells[8]].every(cell => cell.classList.contains(color)),
    [cells[0], cells[4], cells[8]].every(cell => cell.classList.contains(color)),
    [cells[2], cells[4], cells[6]].every(cell => cell.classList.contains(color))
  ]

  if (conditions.some(condition => condition)) {
    endGame(`${color} won !`)
  }
}

function endGame(message) {
  gg = true
  alert(message)
}

function checkDraw() {
  if (gg) return
  if (moves === 9) {
    endGame("It's a draw")
  }
}
