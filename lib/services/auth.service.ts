import { userRepository } from '@/lib/repositories/user.repository';
import { LoginDto, RegisterDto, UserResponseDto, toUserResponseDto } from '@/lib/dto/auth.dto';
import { hashPassword, verifyPassword } from '@/lib/utils/password';
import { generateToken } from '@/lib/utils/jwt';
import { AuthSession } from '@/lib/types/auth.types';
import { AppError } from '@/lib/utils/error-handler';

/**
 * 인증 서비스
 */
export class AuthService {
  /**
   * 로그인
   */
  async login(loginDto: LoginDto): Promise<AuthSession> {
    // 사용자 조회
    const user = await userRepository.findByEmail(loginDto.email);
    if (!user) {
      throw new AppError('이메일 또는 비밀번호가 올바르지 않습니다', 401);
    }

    // 비밀번호 검증
    const isValid = await verifyPassword(loginDto.password, user.password);
    if (!isValid) {
      throw new AppError('이메일 또는 비밀번호가 올바르지 않습니다', 401);
    }

    // JWT 토큰 생성
    const token = await generateToken({
      userId: user.id,
      email: user.email,
    });

    return {
      user: toUserResponseDto(user),
      token: { accessToken: token },
    };
  }

  /**
   * 회원가입
   */
  async register(registerDto: RegisterDto): Promise<AuthSession> {
    // 이메일 중복 확인
    const existingUser = await userRepository.findByEmail(registerDto.email);
    if (existingUser) {
      throw new AppError('이미 사용 중인 이메일입니다', 409);
    }

    // 비밀번호 해싱
    const hashedPassword = await hashPassword(registerDto.password);

    // 사용자 생성
    const user = await userRepository.create({
      email: registerDto.email,
      name: registerDto.name,
      password: hashedPassword,
    });

    // JWT 토큰 생성
    const token = await generateToken({
      userId: user.id,
      email: user.email,
    });

    return {
      user: toUserResponseDto(user),
      token: { accessToken: token },
    };
  }

  /**
   * 세션 검증
   */
  async verifySession(token: string): Promise<UserResponseDto | null> {
    try {
      const { verifyToken } = await import('@/lib/utils/jwt');
      const payload = await verifyToken(token);
      const user = await userRepository.findById(payload.userId);

      if (!user) return null;

      return toUserResponseDto(user);
    } catch {
      return null;
    }
  }
}

// 싱글톤 인스턴스 export
export const authService = new AuthService();
