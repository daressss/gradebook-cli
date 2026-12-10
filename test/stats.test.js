import { test } from 'node:test';
import assert from 'node:assert/strict';
import { average, rankStudents, groupSummary } from '../src/stats.js';

test('average: средний балл считается верно', () => {
  assert.equal(average([8, 9, 10]), 10);
  assert.equal(average([]), 0);
});

test('rankStudents: сортировка по убыванию среднего балла', () => {
  const ranked = rankStudents([
    { name: 'А Б', group: '24-СТ', grades: [5, 5] },
    { name: 'В Г', group: '24-СТ', grades: [9, 9] },
  ]);
  assert.deepEqual(ranked.map((s) => s.name), ['В Г', 'А Б']);
});

test('groupSummary: группировка по полю group', () => {
  const res = groupSummary([
    { group: '24-СТ', grades: [10, 8] },
    { group: '24-СТ', grades: [6] },
    { group: '24-ИТ', grades: [7] },
  ]);
  const st = res.find((g) => g.group === '24-СТ');
  assert.equal(st.count, 2);
  assert.equal(st.avg, 8);
});
