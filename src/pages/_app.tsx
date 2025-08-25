import type { AppProps } from 'next/app';
import { AuthProvider } from '@/contexts/AuthContext';
import '@/styles/globals.css';

/**
 * Next.js App 컴포넌트
 * 전체 애플리케이션의 전역 설정과 상태 관리를 담당합니다.
 */
export default function App({ Component, pageProps }: AppProps) {
  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  );
}

