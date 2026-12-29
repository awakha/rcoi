import { newPasswordSchema } from '@rcoi/contracts';
import { createPrismaClient } from '../common/prisma-client.js';
import { env } from '../config/env.js';
import { seedAdmin, seedDemo, seedMunicipalities } from './seed.js';

/**
 * Первое наполнение базы.
 * На своём компьютере добавляет примерные данные и демонстрационные учётные записи.
 * На рабочем сервере (NODE_ENV=production) создаёт только районы и одного администратора
 * из переменных ADMIN_LOGIN и ADMIN_PASSWORD.
 */
const prisma = createPrismaClient(env.DATABASE_URL);

try {
  const municipalities = await seedMunicipalities(prisma);

  if (await prisma.user.count()) {
    console.info('База уже наполнена.');
  } else if (env.isProduction) {
    const { ADMIN_LOGIN, ADMIN_PASSWORD } = process.env;
    if (!ADMIN_LOGIN || !newPasswordSchema.safeParse(ADMIN_PASSWORD).success) {
      throw new Error('Укажите ADMIN_LOGIN и ADMIN_PASSWORD не короче 10 символов.');
    }
    await seedAdmin(prisma, ADMIN_LOGIN, ADMIN_PASSWORD as string);
    console.info(`Создан администратор ${ADMIN_LOGIN}.`);
  } else {
    await seedDemo(prisma, municipalities);
    console.info('Добавлены примерные данные.');
  }
} finally {
  await prisma.$disconnect();
}
