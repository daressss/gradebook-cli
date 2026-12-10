import { z } from 'zod';

/** Схема записи о студенте. Оценки — по десятибалльной шкале. */
export const studentSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().trim().min(3, 'ФИО слишком короткое'),
  group: z.string().regex(/^\d{2}-[А-ЯA-Z]{2,3}$/, 'Группа должна иметь вид 24-СТ'),
  grades: z.array(z.number().int().min(1).max(10)).min(1, 'Нет ни одной оценки'),
});

export const studentsSchema = z.array(z.unknown());

/**
 * Проверяет список записей: возвращает валидные записи и список ошибок.
 * @param {unknown[]} records
 * @returns {{ valid: object[], errors: {index: number, issues: string[]}[] }}
 */
export function validateStudents(records) {
  const valid = [];
  const errors = [];
  records.forEach((record, index) => {
    const parsed = studentSchema.safeParse(record);
    if (parsed.success) {
      valid.push(parsed.data);
    } else {
      errors.push({
        index,
        issues: parsed.error.issues.map((i) => `${i.path.join('.') || 'запись'}: ${i.message}`),
      });
    }
  });
  return { valid, errors };
}
