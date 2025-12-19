# 구현 가이드

이 문서는 Next.js 15 Starter Kit의 각 레이어를 구현하는 방법을 단계별로 설명합니다.

---

## 목차

1. [환경변수 및 설정](#1-환경변수-및-설정)
2. [타입 정의](#2-타입-정의)
3. [유틸리티 함수](#3-유틸리티-함수)
4. [DTO 클래스](#4-dto-클래스)
5. [Repository 레이어](#5-repository-레이어)
6. [Service 레이어](#6-service-레이어)
7. [Server Actions](#7-server-actions)
8. [미들웨어](#8-미들웨어)
9. [상태 관리 (Zustand)](#9-상태-관리-zustand)
10. [커스텀 훅](#10-커스텀-훅)
11. [UI 컴포넌트](#11-ui-컴포넌트)
12. [페이지 구현](#12-페이지-구현)

---

## 1. 환경변수 및 설정

### config/env.ts

환경변수를 Zod로 검증하여 타입 안전성을 보장합니다.

```typescript
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET은 최소 32자 이상이어야 합니다'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  NEXT_PUBLIC_APP_URL: z.string().url('올바른 URL 형식이 아닙니다'),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});

export type Env = z.infer<typeof envSchema>;
```

### config/site.ts

사이트 전역 설정을 관리합니다.

```typescript
export const siteConfig = {
  name: 'Next.js Starter Kit',
  description: 'Next.js 15 기반 웹 개발 스타터 킷',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  links: {
    github: 'https://github.com/yourusername/claude-nextjs-starterkit',
  },
};

export type SiteConfig = typeof siteConfig;
```

---

## 2. 타입 정의

### lib/types/auth.types.ts

인증 관련 타입을 정의합니다.

```typescript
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
}
```

### lib/types/user.types.ts

사용자 관련 추가 타입을 정의합니다.

```typescript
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
```

---

## 3. 유틸리티 함수

### lib/utils/jwt.ts

JWT 토큰 생성 및 검증 함수입니다.

```typescript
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
```

### lib/utils/password.ts

비밀번호 해싱 및 검증 함수입니다.

```typescript
import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 10;

/**
 * 비밀번호 해싱
 */
export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * 비밀번호 검증
 */
export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}
```

### lib/utils/error-handler.ts

에러 처리 유틸리티입니다.

```typescript
/**
 * 커스텀 애플리케이션 에러
 */
export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

/**
 * 에러 정규화 함수
 */
export function handleError(error: unknown): { message: string; code?: string } {
  if (error instanceof AppError) {
    return {
      message: error.message,
      code: error.code,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
    };
  }

  return {
    message: '알 수 없는 오류가 발생했습니다',
  };
}
```

---

## 4. DTO 클래스

### lib/validators/auth.schema.ts

Zod를 사용한 검증 스키마입니다.

```typescript
import { z } from 'zod';

/**
 * 로그인 스키마
 */
export const loginSchema = z.object({
  email: z.string().email('올바른 이메일 형식이 아닙니다'),
  password: z.string().min(8, '비밀번호는 최소 8자 이상이어야 합니다'),
});

/**
 * 회원가입 스키마
 */
export const registerSchema = z.object({
  name: z.string().min(2, '이름은 최소 2자 이상이어야 합니다'),
  email: z.string().email('올바른 이메일 형식이 아닙니다'),
  password: z
    .string()
    .min(8, '비밀번호는 최소 8자 이상이어야 합니다')
    .regex(/[a-z]/, '비밀번호에 소문자가 포함되어야 합니다')
    .regex(/[A-Z]/, '비밀번호에 대문자가 포함되어야 합니다')
    .regex(/[0-9]/, '비밀번호에 숫자가 포함되어야 합니다'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: '비밀번호가 일치하지 않습니다',
  path: ['confirmPassword'],
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
```

### lib/dto/auth.dto.ts

DTO 클래스를 정의합니다.

```typescript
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
 * 사용자 응답 DTO (비밀번호 제외)
 */
export class UserResponseDto {
  id: string;
  email: string;
  name: string;
  createdAt: Date;

  constructor(user: User) {
    this.id = user.id;
    this.email = user.email;
    this.name = user.name;
    this.createdAt = user.createdAt;
  }

  static fromUser(user: User): UserResponseDto {
    return new UserResponseDto(user);
  }
}
```

---

## 5. Repository 레이어

### lib/repositories/user.repository.ts

데이터 액세스 레이어입니다. 현재는 메모리 기반이지만, 나중에 DB로 쉽게 교체 가능합니다.

```typescript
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
```

---

## 6. Service 레이어

### lib/services/auth.service.ts

비즈니스 로직 레이어입니다.

```typescript
import { userRepository } from '@/lib/repositories/user.repository';
import { LoginDto, RegisterDto, UserResponseDto } from '@/lib/dto/auth.dto';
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
      user: UserResponseDto.fromUser(user),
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
      user: UserResponseDto.fromUser(user),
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

      return UserResponseDto.fromUser(user);
    } catch {
      return null;
    }
  }
}

// 싱글톤 인스턴스 export
export const authService = new AuthService();
```

---

## 7. Server Actions

### lib/actions/auth.actions.ts

Server Actions는 클라이언트에서 직접 호출할 수 있는 서버 함수입니다.

```typescript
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
```

---

## 8. 미들웨어

### middleware.ts

라우트 보호 미들웨어입니다.

```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/utils/jwt';

// 공개 라우트 (인증 불필요)
const publicRoutes = ['/login', '/register', '/'];

// 인증 라우트 (로그인/회원가입)
const authRoutes = ['/login', '/register'];

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  const { pathname } = request.nextUrl;

  // 인증된 사용자가 로그인/회원가입 페이지 접근 시 대시보드로 리다이렉트
  if (token && authRoutes.some((route) => pathname.startsWith(route))) {
    try {
      await verifyToken(token);
      return NextResponse.redirect(new URL('/dashboard', request.url));
    } catch {
      // 토큰이 유효하지 않으면 통과
    }
  }

  // 보호된 라우트 접근 시 인증 확인
  if (!publicRoutes.some((route) => pathname.startsWith(route)) && pathname !== '/') {
    if (!token) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    try {
      await verifyToken(token);
    } catch {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
```

---

## 9. 상태 관리 (Zustand)

### store/auth.store.ts

인증 상태 관리 스토어입니다.

```typescript
import { create } from 'zustand';
import type { UserResponseDto } from '@/lib/dto/auth.dto';
import { getCurrentUser } from '@/lib/actions/auth.actions';

interface AuthState {
  user: UserResponseDto | null;
  isLoading: boolean;
  setUser: (user: UserResponseDto | null) => void;
  loadUser: () => Promise<void>;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,

  setUser: (user) => set({ user }),

  loadUser: async () => {
    set({ isLoading: true });
    try {
      const user = await getCurrentUser();
      set({ user, isLoading: false });
    } catch {
      set({ user: null, isLoading: false });
    }
  },

  clearUser: () => set({ user: null }),
}));
```

### store/ui.store.ts

UI 상태 관리 스토어입니다.

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  isSidebarOpen: boolean;
  theme: 'light' | 'dark' | 'system';
  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      isSidebarOpen: false,
      theme: 'system',

      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

      setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),

      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'ui-storage',
    }
  )
);
```

---

## 10. 커스텀 훅

### hooks/useAuth.ts

인증 관련 커스텀 훅입니다.

```typescript
'use client';

import { useAuthStore } from '@/store/auth.store';
import { useEffect } from 'react';

export function useAuth() {
  const { user, isLoading, loadUser, clearUser } = useAuthStore();

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    clearUser,
  };
}
```

---

## 11. UI 컴포넌트

### components/auth/LoginForm.tsx

로그인 폼 컴포넌트입니다.

```typescript
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from '@/lib/validators/auth.schema';
import { login } from '@/lib/actions/auth.actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setError('');

    const result = await login(data);

    if (result.success) {
      router.push('/dashboard');
      router.refresh();
    } else {
      setError(result.error || '로그인에 실패했습니다');
    }

    setIsLoading(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이메일</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  {...field}
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>비밀번호</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="••••••••"
                  {...field}
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {error && <p className="text-sm text-destructive">{error}</p>}

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? '로그인 중...' : '로그인'}
        </Button>
      </form>
    </Form>
  );
}
```

---

## 12. 페이지 구현

### app/(auth)/login/page.tsx

로그인 페이지입니다.

```typescript
import { LoginForm } from '@/components/auth/LoginForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>로그인</CardTitle>
          <CardDescription>계정에 로그인하여 서비스를 이용하세요</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
          <div className="mt-4 text-center text-sm">
            계정이 없으신가요?{' '}
            <Link href="/register" className="text-primary hover:underline">
              회원가입
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

### app/(main)/layout.tsx

메인 레이아웃입니다 (헤더, 사이드바 포함).

```typescript
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6 md:p-10">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
```

---

## 다음 단계

1. **데이터베이스 추가**: Prisma 또는 Drizzle ORM 설치 후 `user.repository.ts` 수정
2. **추가 기능**: OAuth, 이메일 인증, 권한 관리 등
3. **테스트**: Vitest, React Testing Library 설정
4. **배포**: Vercel, AWS, Docker 등

---

**구현 중 문의사항이 있으시면 이슈를 남겨주세요!**
