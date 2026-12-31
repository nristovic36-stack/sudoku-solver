'use strict';

const SudokuSolver = require('../controllers/sudoku-solver.js');

module.exports = function (app) {

  const solver = new SudokuSolver();

  app.route('/api/check')
    .post((req, res) => {
      const { puzzle, coordinate, value } = req.body;
      if (!puzzle || !coordinate || !value) {
        return res.json({ error: 'Required field(s) missing' });
      }
      const valid = solver.validate(puzzle);
      if (valid !== true) {
        return res.json(valid);
      }
      const row = coordinate.split('')[0];
      const column = coordinate.split('')[1];
      if (
        coordinate.length !== 2 ||
        !/[a-i]/i.test(row) ||
        !/[1-9]/.test(column)
      ) {
        return res.json({ error: 'Invalid coordinate' });
      }
      if (!/^[1-9]$/.test(String(value))) {
        return res.json({ error: 'Invalid value' });
      }

      const validRow = solver.checkRowPlacement(puzzle, row, column, value);
      const validCol = solver.checkColPlacement(puzzle, row, column, value);
      const validReg = solver.checkRegionPlacement(puzzle, row, column, value);
      const conflicts = [];

      if (validRow && validCol && validReg) {
        return res.json({ valid: true });
      } else {
        if (!validRow) conflicts.push('row');
        if (!validCol) conflicts.push('column');
        if (!validReg) conflicts.push('region');
        return res.json({ valid: false, conflict: conflicts });
      }
    });

  app.route('/api/solve')
    .post((req, res) => {
      const { puzzle } = req.body;
      if (!puzzle) {
        return res.json({ error: 'Required field missing' });
      }
      const valid = solver.validate(puzzle);
      if (valid !== true) {
        return res.json(valid);
      }
      const solvedString = solver.solve(puzzle);
      if (!solvedString) {
        return res.json({ error: 'Puzzle cannot be solved' });
      }
      return res.json({ solution: solvedString });
    });
};
