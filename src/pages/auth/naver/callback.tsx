import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { useSocialLogin } from '@/hooks/useSocialLogin';
import LoadingSpinner from '@/components/common/LoadingSpinner';

/**
 * 네이버 로그인 콜백 페이지 컴포넌트
 */
export default function NaverCallbackPage() {
  const router = useRouter();
  const processedRef = useRef(false);
  const { extractAuthCode, handleNaverCallback, handleAuthError } = useSocialLogin();

  useEffect(() => {
    if (processedRef.current) return;

    const { code, state, error: authError, errorDescription } = extractAuthCode();

    if (typeof window !== 'undefined') {
      const consumed = sessionStorage.getItem('naver_code_consumed');
      if (consumed && consumed === code) {
        router.replace('/');
        return;
      }
    }

    processedRef.current = true;

    const processAuthCallback = async () => {
      if (authError) {
        handleAuthError(authError, errorDescription || undefined);
        setTimeout(() => router.replace('/'), 1500);
        return;
      }

      if (code && state) {
        try {
          const cleanUrl = window.location.pathname;
          window.history.replaceState({}, '', cleanUrl);
        } catch {}

        try {
          await handleNaverCallback(code, state);
          if (typeof window !== 'undefined') {
            sessionStorage.setItem('naver_code_consumed', code);
          }
          router.replace('/dashboard');
        } catch (e) {
          setTimeout(() => router.replace('/'), 1500);
        }
        return;
      }

      router.replace('/');
    };

    processAuthCallback();
  }, [extractAuthCode, handleNaverCallback, handleAuthError, router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center bg-white p-10 rounded-lg shadow-lg max-w-md w-full">
        <LoadingSpinner size="large" message="로그인 처리 중..." />
        <p className="mt-5 text-gray-600">잠시만 기다려주세요. 로그인을 처리하고 있습니다.</p>
      </div>
    </div>
  );
}

