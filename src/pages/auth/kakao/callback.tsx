import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { useSocialLogin } from '@/hooks/useSocialLogin';
import LoadingSpinner from '@/components/common/LoadingSpinner';

/**
 * 카카오 로그인 콜백 페이지 컴포넌트
 */
export default function KakaoCallbackPage() {
  const router = useRouter();
  const processedRef = useRef(false);
  const { extractAuthCode, handleKakaoCallback, handleAuthError } = useSocialLogin();

  useEffect(() => {
    if (processedRef.current) return;

    const { code, error: authError, errorDescription } = extractAuthCode();

    // 세션 스토리지로 중복 처리 방지 (React.StrictMode, 새로고침, 뒤로가기 등)
    if (typeof window !== 'undefined') {
      const consumed = sessionStorage.getItem('kakao_code_consumed');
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

      if (code) {
        // URL의 code를 즉시 제거하여 재실행 시 재사용 방지
        try {
          const cleanUrl = window.location.pathname;
          window.history.replaceState({}, '', cleanUrl);
        } catch {}

        try {
          await handleKakaoCallback(code);
          if (typeof window !== 'undefined') {
            sessionStorage.setItem('kakao_code_consumed', code);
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
  }, [extractAuthCode, handleKakaoCallback, handleAuthError, router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center bg-white p-10 rounded-lg shadow-lg max-w-md w-full">
        <LoadingSpinner size="large" message="로그인 처리 중..." />
        <p className="mt-5 text-gray-600">잠시만 기다려주세요. 로그인을 처리하고 있습니다.</p>
      </div>
    </div>
  );
}

