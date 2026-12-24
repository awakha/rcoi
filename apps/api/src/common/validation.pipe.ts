import { BadRequestException, StandardSchemaValidationPipe } from '@nestjs/common';

/** Ошибки проверки приходят по полям, чтобы форма показала их рядом с нужным полем */
export function createValidationPipe() {
  return new StandardSchemaValidationPipe({
    exceptionFactory: (issues) => {
      const fields: Record<string, string> = {};

      for (const { path = [], message } of issues) {
        const name = path
          .map((part) => String(typeof part === 'object' ? part.key : part))
          .join('.');
        fields[name] ??= message;
      }
      return new BadRequestException({ message: 'Проверьте заполненные поля', fields });
    },
  });
}
