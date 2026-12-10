import { readFileSync } from 'node:fs';
import { createLogger } from './logger.js';
import { validateStudents } from './schema.js';
import { rankStudents, groupSummary } from './stats.js';

// Подставляется при сборке (esbuild define); при запуске из исходников — значение по умолчанию.
const VERSION = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : 'dev';

function parseArgs(argv) {
  const args = { file: 'data/students.json', top: 3 };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--top') args.top = Number(argv[++i]);
    else if (argv[i] === '--help' || argv[i] === '-h') args.help = true;
    else if (argv[i] === '--version' || argv[i] === '-v') args.version = true;
    else args.file = argv[i];
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log('Использование: gradebook [файл.json] [--top N] [--version]');
    return 0;
  }
  if (args.version) {
    console.log(`gradebook ${VERSION}`);
    return 0;
  }

  const logger = createLogger();
  logger.info(`Запуск gradebook ${VERSION}, Node.js ${process.version}`);

  let records;
  try {
    records = JSON.parse(readFileSync(args.file, 'utf8'));
    if (!Array.isArray(records)) throw new Error('корневой элемент JSON должен быть массивом');
  } catch (err) {
    logger.error(`Не удалось прочитать «${args.file}»: ${err.message}`);
    return 1;
  }
  logger.info(`Загружено записей: ${records.length}`, { file: args.file });

  const { valid, errors } = validateStudents(records);
  for (const e of errors) {
    logger.warn(`Запись №${e.index + 1} отклонена: ${e.issues.join('; ')}`);
  }
  logger.info(`Прошли валидацию: ${valid.length}, отклонено: ${errors.length}`);
  if (!valid.length) {
    logger.error('Нет корректных данных для анализа');
    return 1;
  }

  const ranking = rankStudents(valid);
  console.log(`\nТоп-${Math.min(args.top, ranking.length)} студентов по среднему баллу:`);
  ranking.slice(0, args.top).forEach((s, i) => {
    console.log(`  ${i + 1}. ${s.name.padEnd(22)} ${s.group}  ${s.avg.toFixed(2)}`);
  });

  console.log('\nСводка по группам:');
  for (const g of groupSummary(valid)) {
    console.log(`  ${g.group}: студентов — ${g.count}, средний балл — ${g.avg.toFixed(2)}`);
  }
  console.log('');
  logger.info('Работа завершена успешно');
  return 0;
}

process.exitCode = main();
