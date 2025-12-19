'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Shield, Zap, Users, CheckCircle } from 'lucide-react';

export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner size={40} />
      </div>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  const features = [
    {
      icon: Shield,
      title: 'JWT 기반 인증',
      description: '안전하고 확장 가능한 JWT 토큰 기반 인증 시스템',
    },
    {
      icon: Zap,
      title: '레이어드 아키텍처',
      description: 'Repository → Service → Actions 구조로 유지보수가 쉬운 코드',
    },
    {
      icon: Users,
      title: '반응형 디자인',
      description: '모바일부터 데스크톱까지 완벽하게 대응하는 UI',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Next.js 15 Starter Kit
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              JWT 기반 인증 시스템이 포함된 완전한 웹 개발 스타터 킷
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link href="/login">시작하기</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/register">회원가입</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t bg-muted/50 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">주요 기능</h2>
            <p className="mt-2 text-muted-foreground">
              모던 웹 개발을 위한 모든 것이 준비되어 있습니다
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title}>
                  <CardHeader>
                    <Icon className="mb-2 h-10 w-10" />
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">기술 스택</h2>
            <p className="mt-2 text-muted-foreground">
              최신 웹 기술로 구축되었습니다
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              'Next.js 15 (App Router)',
              'React 19',
              'TypeScript',
              'Tailwind CSS v4',
              'shadcn/ui',
              'Zustand',
              'React Hook Form + Zod',
              'JWT Authentication',
            ].map((tech) => (
              <div key={tech} className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t bg-muted/50 px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            지금 바로 시작하세요
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            무료로 가입하고 모든 기능을 사용해보세요
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link href="/register">무료로 시작하기</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/login">로그인</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2025 Next.js Starter Kit. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
