import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSocialLogin } from '../hooks/useSocialLogin';
import LoadingSpinner from '../components/common/LoadingSpinner';
import './AuthCallbackPage.css';

/**
 * 소셜 로그인 콜백 페이지 컴포넌트
 * 카카오/네이버 로그인 후 리다이렉트되는 페이지에서 인증 처리를 담당합니다.
 */
const AuthCallbackPage = () => {
  const navigate = useNavigate();
  const { 
    extractAuthCode, 
    handleKakaoCallback, 
    handleNaverCallback, 
    handleAuthError 
  } = useSocialLogin();

  useEffect(() => {
    const processAuthCallback = async () => {
      try {
        // URL에서 인증 코드 추출
        const { code, state, error: authError, errorDescription } = extractAuthCode();
        
        // 에러가 있는 경우 처리
        if (authError) {
          handleAuthError(authError, errorDescription);
          // 3초 후 로그인 페이지로 리다이렉트
          setTimeout(() => {
            navigate('/login');
          }, 3000);
          return;
        }
        
        // 카카오 로그인 콜백 처리
        if (code && window.location.pathname.includes('/auth/kakao/callback')) {
          await handleKakaoCallback(code);
          // 성공 시 대시보드로 리다이렉트
          navigate('/dashboard');
          return;
        }
        
        // 네이버 로그인 콜백 처리
        if (code && state && window.location.pathname.includes('/auth/naver/callback')) {
          await handleNaverCallback(code, state);
          // 성공 시 대시보드로 리다이렉트
          navigate('/dashboard');
          return;
        }
        
        // 유효하지 않은 콜백인 경우 로그인 페이지로 리다이렉트
        navigate('/login');
        
      } catch (error) {
        console.error('인증 콜백 처리 실패:', error);
        // 에러 발생 시 로그인 페이지로 리다이렉트
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      }
    };

    processAuthCallback();
  }, [extractAuthCode, handleKakaoCallback, handleNaverCallback, handleAuthError, navigate]);

  return (
    <div className="auth-callback-page">
      <div className="auth-callback-container">
        <LoadingSpinner 
          size="large" 
          message="로그인 처리 중..." 
        />
        <p className="auth-callback-message">
          잠시만 기다려주세요. 로그인을 처리하고 있습니다.
        </p>
      </div>
    </div>
  );
};

export default AuthCallbackPage;
