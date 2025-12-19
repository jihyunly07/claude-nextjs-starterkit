/**
 * 사용자 인터페이스
 */
export interface User {
  id: string;
  email: string;
  name: string;
  password: string; // 해시된 비밀번호
  createdAt: Date;
  updatedAt: Date;
}

/**
 * 인증 토큰 인터페이스
 */
export interface AuthToken {
  accessToken: string;
}

/**
 * 인증 세션 인터페이스
 * (비밀번호는 제외)
 */
export interface AuthSession {
  user: Omit<User, 'password'>;
  token: AuthToken;
}

/**
 * JWT 페이로드 인터페이스
 */
export interface JWTPayload {
  userId: string;
  email: string;
  iat?: number; // Issued At
  exp?: number; // Expiration Time
  [key: string]: unknown; // jose 호환성을 위한 인덱스 시그니처
}
