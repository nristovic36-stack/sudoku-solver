const chai = require('chai');
const assert = chai.assert;

const Solver = require('../controllers/sudoku-solver.js');
const solver = new Solver();

const validPuzzle =
  '1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.';
const solvedPuzzle =
  '135762984946381257728459613694517832812936745357824196473298561581673429269145378';

suite('Unit Tests', () => {
  test('Logic handles a valid puzzle string of 81 characters', (done) => {
    assert.isTrue(solver.validate(validPuzzle));
    done();
  });

  test('Logic handles a puzzle string with invalid characters (not 1-9 or .)', (done) => {
    const invalidCharPuzzle =
      '1.5..2.84..63.12.7.2..5..g..9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.';
    assert.deepEqual(solver.validate(invalidCharPuzzle), {
      error: 'Invalid characters in puzzle'
    });
    done();
  });

  test('Logic handles a puzzle string that is not 81 characters in length', (done) => {
    const shortPuzzle = '1.5..2.84..63.12.7.2..5..';
    assert.deepEqual(solver.validate(shortPuzzle), {
      error: 'Expected puzzle to be 81 characters long'
    });
    done();
  });

  test('Logic handles a valid row placement', (done) => {
    assert.isTrue(solver.checkRowPlacement(validPuzzle, 'A', '2', '3'));
    done();
  });

  test('Logic handles an invalid row placement', (done) => {
    assert.isFalse(solver.checkRowPlacement(validPuzzle, 'A', '2', '5'));
    done();
  });

  test('Logic handles a valid column placement', (done) => {
    assert.isTrue(solver.checkColPlacement(validPuzzle, 'A', '2', '3'));
    done();
  });

  test('Logic handles an invalid column placement', (done) => {
    assert.isFalse(solver.checkColPlacement(validPuzzle, 'A', '2', '6'));
    done();
  });

  test('Logic handles a valid region (3x3 grid) placement', (done) => {
    assert.isTrue(solver.checkRegionPlacement(validPuzzle, 'A', '2', '3'));
    done();
  });

  test('Logic handles an invalid region (3x3 grid) placement', (done) => {
    assert.isFalse(solver.checkRegionPlacement(validPuzzle, 'A', '2', '2'));
    done();
  });

  test('Valid puzzle strings pass the solver', (done) => {
    assert.equal(solver.solve(validPuzzle), solvedPuzzle);
    done();
  });

  test('Invalid puzzle strings fail the solver', (done) => {
    const unsolvable =
      '115..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.';
    assert.isFalse(solver.solve(unsolvable));
    done();
  });

  test('Solver returns the expected solution for an incomplete puzzle', (done) => {
    assert.equal(solver.solve(validPuzzle), solvedPuzzle);
    done();
  });
});
