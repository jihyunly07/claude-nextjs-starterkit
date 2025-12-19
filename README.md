# Next.js 15 Starter Kit

Next.js 15, TypeScript, Tailwind CSS v4, shadcn/ui를 기반으로 한 웹 개발 스타터 킷입니다.  
레이어드 아키텍처와 모범 사례를 적용하여 확장 가능하고 유지보수가 쉬운 프로젝트 구조를 제공합니다.

> ✅ **공식 문서 검증 완료** (2025-12-09)  
> - Next.js 15 공식 설치 가이드 준수  
> - Tailwind CSS v4 최신 설정 방법 적용  
> - shadcn/ui Next.js 통합 가이드 준수

---

## 📚 목차

- [기술 스택](#-기술-스택)
- [주요 기능](#-주요-기능)
- [프로젝트 구조](#-프로젝트-구조)
- [시작하기](#-시작하기)
- [구현 가이드](#-구현-가이드)
- [개발 명령어](#-개발-명령어)
- [주요 변경사항](#-주요-변경사항)

---

## 🚀 기술 스택

| 카테고리 | 기술 |
|---------|------|
| **프레임워크** | Next.js v15 (App Router) |
| **언어** | TypeScript |
| **스타일링** | Tailwind CSS v4 (config 파일 없음) |
| **UI 컴포넌트** | shadcn/ui |
| **아이콘** | lucide-react |
| **폼 관리** | React Hook Form + Zod |
| **상태관리** | Zustand |
| **인증** | JWT (jose 라이브러리) |
| **개발 도구** | ESLint, Prettier |

---

## ✨ 주요 기능

- ✅ **JWT 기반 인증 시스템** - 로그인/회원가입
- ✅ **레이어드 아키텍처** - Repository → Service → Server Actions
- ✅ **레이아웃 및 네비게이션** - 헤더, 사이드바, 푸터
- ✅ **샘플 페이지** - 대시보드, 프로필
- ✅ **재사용 가능한 컴포넌트**
- ✅ **반응형 디자인** - 모바일 우선
- ✅ **다크모드 지원**
- ✅ **타입 안전성** - TypeScript + Zod 검증

---

## 📁 프로젝트 구조

```
claude-nextjs-starterkit/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # 인증 라우트 그룹
│   │   ├── login/                # 로그인 페이지
│   │   └── register/             # 회원가입 페이지
│   ├── (main)/                   # 메인 애플리케이션
│   │   ├── dashboard/            # 대시보드
│   │   └── profile/              # 프로필
│   ├── layout.tsx                # 루트 레이아웃
│   ├── page.tsx                  # 홈페이지
│   └── globals.css               # 전역 스타일 (Tailwind CSS v4)
│
├── components/                   # React 컴포넌트
│   ├── ui/                       # shadcn/ui 컴포넌트
│   ├── layout/                   # 레이아웃 컴포넌트
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   └── MobileNav.tsx
│   ├── auth/                     # 인증 관련 컴포넌트
│   │   ├── LoginForm.tsx
│   │   └── RegisterForm.tsx
│   └── common/                   # 공통 컴포넌트
│       ├── LoadingSpinner.tsx
│       └── ThemeToggle.tsx
│
├── lib/                          # 비즈니스 로직
│   ├── actions/                  # Server Actions (Controller)
│   │   ├── auth.actions.ts
│   │   └── user.actions.ts
│   ├── services/                 # 비즈니스 로직 레이어
│   │   ├── auth.service.ts
│   │   └── user.service.ts
│   ├── repositories/             # 데이터 액세스 레이어
│   │   └── user.repository.ts
│   ├── dto/                      # Data Transfer Objects
│   │   └── auth.dto.ts
│   ├── validators/               # Zod 검증 스키마
│   │   └── auth.schema.ts
│   ├── utils/                    # 유틸리티 함수
│   │   ├── cn.ts                 # className 병합
│   │   ├── jwt.ts                # JWT 처리
│   │   └── password.ts           # 비밀번호 해싱
│   ├── constants/                # 상수
│   │   ├── routes.ts
│   │   └── messages.ts
│   └── types/                    # TypeScript 타입
│       └── auth.types.ts
│
├── store/                        # Zustand 상태 관리
│   ├── auth.store.ts
│   └── ui.store.ts
│
├── hooks/                        # 커스텀 훅
│   ├── useAuth.ts
│   └── useToast.ts
│
├── config/                       # 설정 파일
│   ├── env.ts                    # 환경변수 검증
│   └── site.ts                   # 사이트 설정
│
├── middleware.ts                 # Next.js 미들웨어 (라우트 보호)
├── postcss.config.mjs            # PostCSS 설정 (Tailwind v4)
├── .env.example                  # 환경변수 예시
├── .env.local                    # 환경변수 (로컬)
└── README.md                     # 이 파일
```

---

## 🎯 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경변수 설정

`.env.local` 파일을 확인하고 필요시 수정하세요:

```env
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
JWT_SECRET=dev-secret-key-min-32-chars-long-change-in-production-environment-for-security
JWT_EXPIRES_IN=7d
```

> ⚠️ **프로덕션 환경**에서는 반드시 `JWT_SECRET`을 안전한 값으로 변경하세요!

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

---

## 📖 구현 가이드

### 레이어드 아키텍처

이 프로젝트는 다음과 같은 레이어드 아키텍처를 따릅니다:

```
Client (Form)
    ↓
Server Action (auth.actions.ts) - Controller 레이어
    ↓
Service (auth.service.ts) - 비즈니스 로직 레이어
    ↓
Repository (user.repository.ts) - 데이터 액세스 레이어
    ↓
Data Source (메모리/DB)
```

### 주요 구현 패턴

#### 1. **환경변수 검증** (`config/env.ts`)

```typescript
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().default('7d'),
  NEXT_PUBLIC_APP_URL: z.string().url(),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});
```

#### 2. **타입 정의** (`lib/types/auth.types.ts`)

```typescript
export interface User {
  id: string;
  email: string;
  name: string;
  password: string; // 해시된 비밀번호
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthToken {
  accessToken: string;
}

export interface AuthSession {
  user: Omit<User, 'password'>;
  token: AuthToken;
}

export interface JWTPayload {
  userId: string;
  email: string;
  iat?: number;
  exp?: number;
}
```

#### 3. **Zod 검증 스키마** (`lib/validators/auth.schema.ts`)

```typescript
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('올바른 이메일 형식이 아닙니다'),
  password: z.string().min(8, '비밀번호는 최소 8자 이상이어야 합니다'),
});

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

#### 4. **JWT 유틸리티** (`lib/utils/jwt.ts`)

```typescript
import { SignJWT, jwtVerify } from 'jose';
import { env } from '@/config/env';
import { JWTPayload } from '@/lib/types/auth.types';

const secret = new TextEncoder().encode(env.JWT_SECRET);

export async function generateToken(payload: JWTPayload): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(env.JWT_EXPIRES_IN)
    .sign(secret);
}

export async function verifyToken(token: string): Promise<JWTPayload> {
  const { payload } = await jwtVerify(token, secret);
  return payload as JWTPayload;
}
```

#### 5. **비밀번호 해싱** (`lib/utils/password.ts`)

```typescript
import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 10;

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}
```

### 더 많은 예시

자세한 구현 예시는 `IMPLEMENTATION_GUIDE.md` 파일을 참고하세요.

---

## 🛠 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린트 검사
npm run lint

# 코드 포맷팅 (설정 후)
npm run format

# 타입 체크
npx tsc --noEmit
```

---

## 🔄 주요 변경사항 (Tailwind CSS v4)

### ⚠️ Tailwind CSS v4 설정

**중요한 변경사항:**

1. **PostCSS 설정 필수** (`postcss.config.mjs`)
   ```javascript
   const config = {
     plugins: {
       '@tailwindcss/postcss': {},
     },
   };
   export default config;
   ```

2. **globals.css 임포트 방식**
   ```css
   @import "tailwindcss";
   ```
   - ❌ ~~`@tailwind base;`~~ (v3 방식)
   - ✅ `@import "tailwindcss";` (v4 방식)

3. **tailwind.config.js 불필요**
   - Tailwind CSS v4는 별도의 config 파일이 필요 없습니다
   - 모든 설정은 CSS 파일 내에서 관리됩니다

---

## 🎨 shadcn/ui 컴포넌트 추가

프로젝트에 추가 컴포넌트가 필요한 경우:

```bash
# 단일 컴포넌트 추가
npx shadcn@latest add [component-name]

# 예시
npx shadcn@latest add dialog
npx shadcn@latest add select
npx shadcn@latest add table
```

---

## 🔒 보안 고려사항

1. **JWT_SECRET**: 프로덕션 환경에서는 최소 32자 이상의 안전한 시크릿 사용
2. **httpOnly 쿠키**: 인증 토큰은 httpOnly 쿠키에 저장
3. **CSRF 보호**: Server Actions는 기본적으로 CSRF 보호 제공
4. **환경변수**: 민감한 정보는 `.env.local`에 저장하고 git에 커밋하지 않기

---

## 📚 참고 자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [Tailwind CSS v4 문서](https://tailwindcss.com/docs)
- [shadcn/ui 문서](https://ui.shadcn.com/)
- [Zod 문서](https://zod.dev/)
- [React Hook Form 문서](https://react-hook-form.com/)

---

## 📝 라이센스

MIT License

---

## 🤝 기여

이슈와 풀 리퀘스트를 환영합니다!

---

**Built with ❤️ using Next.js 15**
