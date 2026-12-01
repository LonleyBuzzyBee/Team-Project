import assert from 'node:assert/strict';
import test from 'node:test';
import { getMapSector, isWallAt } from '../src/collision.mjs';

const maze = [
  [1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1],
  [1, 1, 1, 0, 1],
  [1, 1, 1, 1, 1],
];

test('the starting cell is traversable and its neighboring wall blocks movement', () => {
  assert.deepEqual(getMapSector({ x: 0, z: 0 }, maze.length, 250), { x: 3, z: 3 });
  assert.equal(isWallAt({ x: 0, z: 0 }, maze, 250), false);
  assert.equal(isWallAt({ x: 250, z: 0 }, maze, 250), true);
});

test('positions beyond the maze are solid rather than crashing movement', () => {
  assert.equal(isWallAt({ x: -10000, z: 0 }, maze, 250), true);
  assert.equal(isWallAt({ x: 0, z: 10000 }, maze, 250), true);
});
