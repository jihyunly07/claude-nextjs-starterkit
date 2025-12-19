'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { authService } from '@/lib/services/auth.service';
import { LoginDto, RegisterDto } from '@/lib/dto/auth.dto';
import { loginSchema, registerSchema } from '@/lib/validators/auth.schema';
import { handleError } from '@/lib/utils/error-handler';

/**
 * 로그인 Server Action
 */
export async function login(formData: unknown) {
  try {
    // 유효성 검증
    const validatedData = loginSchema.parse(formData);

    // DTO 생성
    const loginDto = new LoginDto(validatedData);

    // 서비스 호출
    const session = await authService.login(loginDto);

    // 쿠키에 토큰 저장
    (await cookies()).set('auth-token', session.token.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7일
      path: '/',
    });

    return { success: true, user: session.user };
  } catch (error) {
    const handledError = handleError(error);
    return {
      success: false,
      error: handledError.message,
    };
  }
}

/**
 * 회원가입 Server Action
 */
export async function register(formData: unknown) {
  try {
    // 유효성 검증
    const validatedData = registerSchema.parse(formData);

    // DTO 생성
    const registerDto = new RegisterDto({
      email: validatedData.email,
      password: validatedData.password,
      name: validatedData.name,
    });

    // 서비스 호출
    const session = await authService.register(registerDto);

    // 쿠키에 토큰 저장
    (await cookies()).set('auth-token', session.token.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return { success: true, user: session.user };
  } catch (error) {
    const handledError = handleError(error);
    return {
      success: false,
      error: handledError.message,
    };
  }
}

/**
 * 로그아웃 Server Action
 */
export async function logout() {
  (await cookies()).delete('auth-token');
  redirect('/login');
}

/**
 * 현재 사용자 조회 Server Action
 */
export async function getCurrentUser() {
  const token = (await cookies()).get('auth-token')?.value;
  if (!token) return null;

  return await authService.verifySession(token);
}
