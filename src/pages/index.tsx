import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';
import { useAuth } from '@/contexts/AuthContext';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import ErrorMessage from '@/components/common/ErrorMessage';

// 로그인 화면은 클라이언트 전용으로 렌더링하여 SSR/CSR 불일치 방지
const LoginScreen = dynamic(() => import('@/components/auth/LoginScreen'), { ssr: false });

export default function HomePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const redirectingRef = useRef(false);
  const { isAuthenticated, loading, error, clearError } = useAuth();

  useEffect(() => { setMounted(true); }, []);

  // 미리 대시보드 페이지를 프리패치하여 전환 실패(Abort) 방지
  useEffect(() => {
    if (mounted) {
      router.prefetch('/dashboard').catch(() => {});
    }
  }, [mounted, router]);

  useEffect(() => {
    if (!mounted || loading) return;
    if (isAuthenticated && !redirectingRef.current) {
      redirectingRef.current = true;
      // 약간의 딜레이 후 전환하여 렌더 충돌 방지
      setTimeout(() => {
        if (router.pathname !== '/dashboard') {
          router.replace('/dashboard').catch(() => { redirectingRef.current = false; });
        }
      }, 0);
    }
  }, [mounted, loading, isAuthenticated, router]);

  // 리다이렉트 진행 중이거나 로딩 중이면 스피너 노출
  if (!mounted || loading || (isAuthenticated && redirectingRef.current)) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner fullScreen={true} message="대시보드로 이동 중..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {error && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-11/12">
          <ErrorMessage message={error} type="error" onClose={clearError} />
        </div>
      )}
      <LoginScreen />
    </div>
  );
}
  

