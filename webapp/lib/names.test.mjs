// node lib/names.test.mjs
import assert from 'node:assert/strict'
import { displayName } from './game.js'

for (const [stored, shown] of [
  ['DemoPlayer', 'Demo Player'], ['OnePieceGuy', 'One Piece Guy'], ['HunterX', 'Hunter X'], ['SoloLevelUp', 'Solo Level Up'],
  ['PHCKing', 'PHC King'], ['demo_player', 'demo player'], ['Naruto99Fan', 'Naruto99 Fan'], ['zoro', 'zoro'], ['___', '___'], ['', ''],
]) assert.equal(displayName(stored), shown, stored)
assert.equal(displayName(undefined), '')
console.log('names ok')
