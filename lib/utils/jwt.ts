import { SignJWT, jwtVerify } from 'jose';
import { env } from '@/config/env';
import { JWTPayload } from '@/lib/types/auth.types';

const secret = new TextEncoder().encode(env.JWT_SECRET);

/**
 * JWT 토큰 생성
 */
export async function generateToken(payload: JWTPayload): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(env.JWT_EXPIRES_IN)
    .sign(secret);
}

/**
 * JWT 토큰 검증
 */
export async function verifyToken(token: string): Promise<JWTPayload> {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as JWTPayload;
  } catch (error) {
    throw new Error('유효하지 않은 토큰입니다');
  }
}
