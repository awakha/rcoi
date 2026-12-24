import { applyDecorators } from '@nestjs/common';
import { ApiBody } from '@nestjs/swagger';
import { z } from 'zod';

/** Описывает тело запроса в Swagger по той же схеме Zod, которая его проверяет */
export function ApiZodBody(schema: z.ZodType) {
  const jsonSchema = z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' });
  return applyDecorators(ApiBody({ schema: jsonSchema as never }));
}
