import './night-mode.js'

class TicTacToe {

  grid = document.querySelector('section')
  cells = []
  moves = 0

  gg = false

  constructor(gridSize, hardmode = false) {
    this.gridSize = gridSize
    this.cellsCount = gridSize * gridSize

    this.createBoard()
  }

  createBoard() {

    const locate = (cell, i) => {
      const row = Math.floor(i / this.gridSize)
      const column = i % this.gridSize

      cell.setAttribute('row', row)
      cell.setAttribute('column', column)

      if (row === column) cell.setAttribute('diagonal-0', null)
      if (row + column === this.gridSize - 1) cell.setAttribute('diagonal-1', "")
    }

    const defineGrid = () => {
      const cellWidth = 75 / this.gridSize
      this.grid.innerHTML = ""
      this.grid.style.gridTemplate = `repeat(${this.gridSize}, ${cellWidth}vh) / repeat(${this.gridSize}, ${cellWidth}vh)`
    }

    defineGrid()

    for (let i = 0; i < this.cellsCount; i++) {
      const cell = document.createElement('div')

      cell.style.fontSize = `${250 / this.gridSize}px`

      locate(cell, i)

      cell.addEventListener('click', () => {
        this.playerTurn(cell)
      })

      this.cells.push(cell)
      this.grid.append(cell)
    }
  }

  playerTurn(cell) {
    if (this.gg) return

    const color = "blue"

    if (!cell.hasAttribute('taken')) {

      cell.classList.add(color)
      cell.setAttribute('taken', '')

      this.moves++

      this.checkWin(color)
      this.checkDraw()
      this.aiTurn()
    }
  }

  aiTurn() {
    if (this.gg) return

    const color = "red"

    const emptyCells = Array.from(this.cells).filter(cell => !cell.hasAttribute('taken'))
    const targetedCell = emptyCells[Math.floor(Math.random() * emptyCells.length)]
    targetedCell.classList.add(color)
    targetedCell.setAttribute('taken', '')
    this.moves++

    this.checkWin(color)
    this.checkDraw()
  }

  checkWin(color) {

    const getConditions = () => {

      const conditions = []

      for (let i = 0; i < this.gridSize; i++) {

        const row = this.cells.filter(cell => parseInt(cell.getAttribute(`row`)) === i)
        conditions.push(row)

        const column = this.cells.filter(cell => parseInt(cell.getAttribute(`column`)) === i)
        conditions.push(column)

        const diagonal = this.cells.filter(cell => cell.hasAttribute(`diagonal-${i}`))
        if (diagonal.length > 0) conditions.push(diagonal)
      }

      return conditions
    }

    const checking = getConditions().some(condition => condition.every(cell => cell.classList.contains(color)))

    if (checking) {
      this.endGame(`${color} won !`)
    }
  }

  endGame(message) {
    this.gg = true
    if (confirm(`${message} \nPlay again ?`)) init()
  }

  checkDraw() {
    if (this.gg) return
    if (this.moves === this.cellsCount) {
      this.endGame("It's a draw")
    }
  }
}

function init() {
  const size = prompt("What is the size of the grid ?")
  if (parseInt(size) > 0) {
    new TicTacToe(size)
  } else {
    alert('Please type a valid number')
    init()
  }
}

addEventListener('load', () => {
  init()
  const restart = document.querySelector('[restart]')
  restart.addEventListener('click', () => {
    init()
  })
})