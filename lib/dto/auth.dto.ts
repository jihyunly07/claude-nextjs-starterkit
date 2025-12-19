import { User } from '@/lib/types/auth.types';

/**
 * 로그인 DTO
 */
export class LoginDto {
  email: string;
  password: string;

  constructor(data: { email: string; password: string }) {
    this.email = data.email;
    this.password = data.password;
  }
}

/**
 * 회원가입 DTO
 */
export class RegisterDto {
  email: string;
  password: string;
  name: string;

  constructor(data: { email: string; password: string; name: string }) {
    this.email = data.email;
    this.password = data.password;
    this.name = data.name;
  }
}

/**
 * 사용자 응답 DTO 타입 (비밀번호 제외)
 */
export interface UserResponseDto {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * User를 UserResponseDto로 변환하는 헬퍼 함수
 */
export function toUserResponseDto(user: User): UserResponseDto {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}
