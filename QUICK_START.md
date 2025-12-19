# 빠른 시작 가이드

## ✅ 완료된 설정

다음 항목들이 이미 설정되어 있습니다:

- ✅ Next.js 15 프로젝트 생성
- ✅ Tailwind CSS v4 + PostCSS 설정
- ✅ shadcn/ui 초기화 및 핵심 컴포넌트 설치
- ✅ 프로젝트 디렉토리 구조
- ✅ 환경변수 파일 (.env.local, .env.example)
- ✅ Prettier 설정
- ✅ 개발 서버 실행 확인

## 🚀 다음 단계

### 1. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 (또는 3001) 열기

### 2. 구현 시작

프로젝트의 핵심 기능을 구현하려면:

1. **`IMPLEMENTATION_GUIDE.md`** 파일을 열어 단계별 가이드 확인
2. **`examples/`** 디렉토리에서 예시 코드 참고
3. 필요한 파일을 순서대로 생성

### 3. 권장 구현 순서

```
1단계: 기본 설정
  ↓ config/env.ts          # 환경변수 검증
  ↓ config/site.ts         # 사이트 설정

2단계: 타입 및 유틸리티
  ↓ lib/types/auth.types.ts      # 타입 정의
  ↓ lib/utils/jwt.ts              # JWT 유틸리티
  ↓ lib/utils/password.ts         # 비밀번호 해싱

3단계: 레이어드 아키텍처
  ↓ lib/validators/auth.schema.ts # Zod 검증
  ↓ lib/dto/auth.dto.ts           # DTO 클래스
  ↓ lib/repositories/user.repository.ts # Repository
  ↓ lib/services/auth.service.ts  # Service
  ↓ lib/actions/auth.actions.ts   # Server Actions

4단계: 미들웨어 및 상태 관리
  ↓ middleware.ts          # 라우트 보호
  ↓ store/auth.store.ts    # 인증 상태
  ↓ hooks/useAuth.ts       # 커스텀 훅

5단계: UI 및 페이지
  ↓ components/auth/LoginForm.tsx
  ↓ app/(auth)/login/page.tsx
  ↓ ... 나머지 컴포넌트 및 페이지
```

## 📚 문서 가이드

| 문서 | 설명 |
|------|------|
| `README.md` | 프로젝트 개요 및 기술 스택 |
| `IMPLEMENTATION_GUIDE.md` | 상세한 구현 가이드 및 코드 예시 |
| `QUICK_START.md` | 이 파일 - 빠른 시작 가이드 |
| `examples/` | 주요 파일들의 예시 코드 |

## 🛠 유용한 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# shadcn/ui 컴포넌트 추가
npx shadcn@latest add [component-name]

# 타입 체크
npx tsc --noEmit

# 린트 검사
npm run lint
```

## 💡 팁

1. **코드 예시 활용**: `IMPLEMENTATION_GUIDE.md`의 코드를 복사하여 사용하세요
2. **단계별 구현**: 한 번에 모든 파일을 만들지 말고, 레이어별로 천천히 구현하세요
3. **타입 우선**: 타입을 먼저 정의하면 나머지 구현이 쉬워집니다
4. **테스트**: 각 레이어를 구현한 후 동작을 확인하세요

## ⚠️ 주의사항

### Tailwind CSS v4

이 프로젝트는 **Tailwind CSS v4**를 사용합니다:

- ✅ `postcss.config.mjs` 파일 필수
- ✅ `@import "tailwindcss";` 사용
- ❌ `tailwind.config.js` 파일 불필요

### 환경변수

프로덕션 배포 전 반드시 `.env.local`의 `JWT_SECRET`을 변경하세요:

```env
# ❌ 개발용 (변경 필요!)
JWT_SECRET=dev-secret-key-min-32-chars-long-change-in-production-environment-for-security

# ✅ 프로덕션용 (안전한 랜덤 문자열)
JWT_SECRET=your-very-secure-random-string-at-least-32-characters-long
```

## 🆘 도움이 필요하신가요?

1. **구현 가이드 확인**: `IMPLEMENTATION_GUIDE.md`
2. **예시 코드 참고**: `examples/` 디렉토리
3. **공식 문서**:
   - [Next.js](https://nextjs.org/docs)
   - [Tailwind CSS v4](https://tailwindcss.com/docs)
   - [shadcn/ui](https://ui.shadcn.com/)

---

**Happy Coding! 🎉**
