import { User } from '@/lib/types/auth.types';

/**
 * 임시 메모리 저장소 (추후 Prisma/Drizzle로 교체 가능)
 */
const users: User[] = [];

/**
 * 사용자 Repository
 */
export class UserRepository {
  /**
   * 이메일로 사용자 조회
   */
  async findByEmail(email: string): Promise<User | null> {
    const user = users.find((u) => u.email === email);
    return user || null;
  }

  /**
   * ID로 사용자 조회
   */
  async findById(id: string): Promise<User | null> {
    const user = users.find((u) => u.id === id);
    return user || null;
  }

  /**
   * 사용자 생성
   */
  async create(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    const user: User = {
      id: crypto.randomUUID(),
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    users.push(user);
    return user;
  }

  /**
   * 사용자 정보 수정
   */
  async update(id: string, userData: Partial<User>): Promise<User | null> {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;

    users[index] = {
      ...users[index],
      ...userData,
      updatedAt: new Date(),
    };
    return users[index];
  }

  /**
   * 사용자 삭제
   */
  async delete(id: string): Promise<boolean> {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return false;

    users.splice(index, 1);
    return true;
  }
}

// 싱글톤 인스턴스 export
export const userRepository = new UserRepository();
