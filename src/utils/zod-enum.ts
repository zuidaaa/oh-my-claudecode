import type { z } from 'zod';

/**
 * Zod 4 types `z.ZodEnum` by a value map, where Zod 3 took the tuple of
 * values. This keeps the tuple spelling the tool schema types were written in.
 */
export type ZodTupleEnum<T extends readonly string[]> = z.ZodEnum<{ [K in T[number]]: K }>;
