/** Средний балл. Для пустого массива возвращает 0. */
export function average(grades) {
  if (!grades.length) return 0;
  return grades.reduce((sum, g) => sum + g, 0) / grades.length;
}

/** Студенты, отсортированные по убыванию среднего балла. */
export function rankStudents(students) {
  return students
    .map((s) => ({ ...s, avg: average(s.grades) }))
    .sort((a, b) => b.avg - a.avg || a.name.localeCompare(b.name, 'ru'));
}

/** Сводка по группам: количество студентов и средний балл группы. */
export function groupSummary(students) {
  const groups = new Map();
  for (const s of students) {
    const entry = groups.get(s.group) ?? { group: s.group, count: 0, grades: [] };
    entry.count += 1;
    entry.grades.push(...s.grades);
    groups.set(s.group, entry);
  }
  return [...groups.values()].map(({ group, count, grades }) => ({ group, count, avg: average(grades) }));
}
