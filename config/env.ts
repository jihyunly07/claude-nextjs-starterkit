import { z } from 'zod';

/**
 * 환경변수 검증 스키마
 */
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET은 최소 32자 이상이어야 합니다'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  NEXT_PUBLIC_APP_URL: z.string().url('올바른 URL 형식이 아닙니다'),
});

/**
 * 환경변수 파싱 및 검증
 */
export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});

/**
 * 환경변수 타입
 */
export type Env = z.infer<typeof envSchema>;
