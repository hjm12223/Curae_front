import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useSocialLogin } from '../hooks/useSocialLogin';
import LoginScreen from '../components/auth/LoginScreen';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import './LoginPage.css';

/**
 * 로그인 페이지 컴포넌트
 * 사용자 인증 상태를 확인하고 로그인 화면을 표시합니다.
 */
const LoginPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, loading, error, clearError } = useAuth();
  const { extractAuthCode, handleKakaoCallback, handleNaverCallback, handleAuthError } = useSocialLogin();

  // 컴포넌트 마운트 시 인증 코드 확인
  useEffect(() => {
    const handleAuthCallback = async () => {
      const { code, state, error: authError, errorDescription } = extractAuthCode();
      
      // 에러가 있는 경우 처리
      if (authError) {
        handleAuthError(authError, errorDescription);
        return;
      }
      
      // 카카오 로그인 콜백 처리
      if (code && window.location.pathname.includes('/auth/kakao/callback')) {
        try {
          await handleKakaoCallback(code);
        } catch (error) {
          console.error('카카오 로그인 콜백 처리 실패:', error);
        }
        return;
      }
      
      // 네이버 로그인 콜백 처리
      if (code && state && window.location.pathname.includes('/auth/naver/callback')) {
        try {
          await handleNaverCallback(code, state);
        } catch (error) {
          console.error('네이버 로그인 콜백 처리 실패:', error);
        }
        return;
      }
    };

    handleAuthCallback();
  }, [extractAuthCode, handleKakaoCallback, handleNaverCallback, handleAuthError]);

  // 이미 로그인된 경우 메인 페이지로 리다이렉트
  useEffect(() => {
    if (isAuthenticated && !loading) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, loading, navigate]);

  // 초기 로딩 중인 경우 스피너 표시
  if (loading) {
    return (
      <div className="login-page">
        <LoadingSpinner 
          fullScreen={true} 
          message="인증 정보를 확인하는 중..." 
        />
      </div>
    );
  }

  return (
    <div className="login-page">
      {/* 에러 메시지 표시 */}
      {error && (
        <ErrorMessage 
          message={error} 
          type="error" 
          onClose={clearError}
        />
      )}
      
      {/* 로그인 화면 */}
      <LoginScreen />
    </div>
  );
};

export default LoginPage;
