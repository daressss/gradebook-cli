import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateStudents } from '../src/schema.js';

test('validateStudents: корректная запись проходит проверку', () => {
  const { valid, errors } = validateStudents([{ id: 1, name: 'Иванов Иван', group: '24-СТ', grades: [9, 10] }]);
  assert.equal(valid.length, 1);
  assert.equal(errors.length, 0);
});

test('validateStudents: оценка вне шкалы 1–10 отклоняется', () => {
  const { valid, errors } = validateStudents([{ id: 2, name: 'Орлов Сергей', group: '24-ИТ', grades: [11] }]);
  assert.equal(valid.length, 0);
  assert.equal(errors.length, 1);
});

test('validateStudents: слишком короткое имя и пустые оценки отклоняются', () => {
  const { errors } = validateStudents([{ id: 3, name: 'Ли', group: '24-СТ', grades: [] }]);
  assert.equal(errors[0].issues.length, 2);
});
