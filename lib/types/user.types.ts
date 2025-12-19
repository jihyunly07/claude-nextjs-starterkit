import { User } from './auth.types';

/**
 * 사용자 프로필 (비밀번호 제외)
 */
export type UserProfile = Omit<User, 'password'>;

/**
 * 사용자 업데이트 데이터
 */
export interface UpdateUserData {
  name?: string;
  email?: string;
}
