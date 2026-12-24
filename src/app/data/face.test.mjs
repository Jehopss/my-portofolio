// Run with: node --test src/app/data/face.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";

import { FACE, overlap } from "./face.ts";

test("overlap is shared area over covered area", () => {
  const box = { x: 0, y: 0, w: 20, h: 20 };
  assert.equal(overlap(FACE, FACE), 100);
  assert.equal(overlap(box, { ...box, x: 10 }), 33); // half of each: 200 of 600
  assert.equal(overlap(box, { x: 5, y: 5, w: 10, h: 10 }), 25); // one inside the other
  assert.equal(overlap(box, { ...box, x: 20 }), 0); // only touching
  assert.equal(overlap(box, { ...box, x: 50, y: 50 }), 0); // apart on both axes
});
