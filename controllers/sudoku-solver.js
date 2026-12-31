class SudokuSolver {

  validate(puzzleString) {
    if (!puzzleString) {
      return { error: 'Required field missing' };
    }
    if (puzzleString.length !== 81) {
      return { error: 'Expected puzzle to be 81 characters long' };
    }
    if (/[^1-9.]/.test(puzzleString)) {
      return { error: 'Invalid characters in puzzle' };
    }
    return true;
  }

  letterToNumber(row) {
    switch (row.toUpperCase()) {
      case 'A': return 1;
      case 'B': return 2;
      case 'C': return 3;
      case 'D': return 4;
      case 'E': return 5;
      case 'F': return 6;
      case 'G': return 7;
      case 'H': return 8;
      case 'I': return 9;
      default: return 'none';
    }
  }

  checkRowPlacement(puzzleString, row, column, value) {
    const grid = this.transform(puzzleString);
    row = this.letterToNumber(row);
    if (grid[row - 1][column - 1] == value) {
      return true;
    }
    for (let i = 0; i < 9; i++) {
      if (grid[row - 1][i] == value) {
        return false;
      }
    }
    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    const grid = this.transform(puzzleString);
    row = this.letterToNumber(row);
    if (grid[row - 1][column - 1] == value) {
      return true;
    }
    for (let i = 0; i < 9; i++) {
      if (grid[i][column - 1] == value) {
        return false;
      }
    }
    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    const grid = this.transform(puzzleString);
    row = this.letterToNumber(row);
    if (grid[row - 1][column - 1] == value) {
      return true;
    }
    const startRow = row - ((row - 1) % 3) - 1;
    const startCol = column - ((column - 1) % 3) - 1;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (grid[i + startRow][j + startCol] == value) {
          return false;
        }
      }
    }
    return true;
  }

  solveSudoku(grid, row, col) {
    const N = 9;
    if (row === N - 1 && col === N) {
      return grid;
    }
    if (col === N) {
      row++;
      col = 0;
    }
    if (grid[row][col] !== 0) {
      return this.solveSudoku(grid, row, col + 1);
    }
    for (let num = 1; num < 10; num++) {
      if (this.isSafe(grid, row, col, num)) {
        grid[row][col] = num;
        if (this.solveSudoku(grid, row, col + 1)) {
          return grid;
        }
      }
      grid[row][col] = 0;
    }
    return false;
  }

  isSafe(grid, row, col, num) {
    for (let x = 0; x <= 8; x++) {
      if (grid[row][x] === num) {
        return false;
      }
    }
    for (let x = 0; x <= 8; x++) {
      if (grid[x][col] === num) {
        return false;
      }
    }
    const startRow = row - (row % 3);
    const startCol = col - (col % 3);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (grid[i + startRow][j + startCol] === num) {
          return false;
        }
      }
    }
    return true;
  }

  transform(puzzleString) {
    const grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    let row = -1;
    let col = 0;
    for (let i = 0; i < puzzleString.length; i++) {
      if (i % 9 === 0) {
        row++;
      }
      if (col % 9 === 0) {
        col = 0;
      }
      grid[row][col] = puzzleString[i] === '.' ? 0 : +puzzleString[i];
      col++;
    }
    return grid;
  }

  transformBack(grid) {
    return grid.flat().join('');
  }

  solve(puzzleString) {
    if (this.validate(puzzleString) !== true) {
      return false;
    }
    const grid = this.transform(puzzleString);
    const solved = this.solveSudoku(grid, 0, 0);
    if (!solved) {
      return false;
    }
    return this.transformBack(solved);
  }
}

module.exports = SudokuSolver;
