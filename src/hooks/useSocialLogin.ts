import { useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  getKakaoLoginUrl, 
  getNaverLoginUrl, 
  processKakaoLogin, 
  processNaverLogin 
} from '@/lib/authService';

/**
 * 소셜 로그인 기능을 관리하는 커스텀 훅
 * 카카오와 네이버 로그인 기능을 제공합니다.
 */
export const useSocialLogin = () => {
  const { loginSuccess, dispatch } = useAuth();

  /**
   * 카카오 로그인 시작
   * 카카오 로그인 페이지로 리다이렉트합니다.
   */
  const handleKakaoLogin = useCallback(() => {
    console.log('handleKakaoLogin called'); // 함수 호출 로그 추가
    try {
      // 로그인 시작 상태로 설정
      dispatch({ type: 'LOGIN_START' });
      
      // 카카오 로그인 URL로 리다이렉트
      const loginUrl = getKakaoLoginUrl();
      console.log('[KakaoLogin] Generated Login URL:', loginUrl); // 디버깅을 위한 로그 추가
      window.location.href = loginUrl;
    } catch (error) {
      console.error('카카오 로그인 시작 에러:', error);
      dispatch({ 
        type: 'LOGIN_FAILURE', 
        payload: '카카오 로그인을 시작할 수 없습니다.' 
      });
    }
  }, [dispatch]);

  /**
   * 네이버 로그인 시작
   * 네이버 로그인 페이지로 리다이렉트합니다.
   */
  const handleNaverLogin = useCallback(() => {
    try {
      // 로그인 시작 상태로 설정
      dispatch({ type: 'LOGIN_START' });
      
      // 네이버 로그인 URL로 리다이렉트
      const loginUrl = getNaverLoginUrl();
      window.location.href = loginUrl;
    } catch (error) {
      console.error('네이버 로그인 시작 에러:', error);
      dispatch({ 
        type: 'LOGIN_FAILURE', 
        payload: '네이버 로그인을 시작할 수 없습니다.' 
      });
    }
  }, [dispatch]);

  /**
   * 카카오 로그인 콜백 처리
   * 카카오 인증 코드를 받아서 로그인을 완료합니다.
   * @param {string} code - 카카오 인증 코드
   */
  const handleKakaoCallback = useCallback(async (code: string) => {
    try {
      // 로그인 시작 상태로 설정
      dispatch({ type: 'LOGIN_START' });
      
      // 카카오 로그인 프로세스 실행
      const userData = await processKakaoLogin(code);
      
      // 로그인 성공 처리
      loginSuccess(userData);
      
      // 성공 메시지 표시 (선택사항)
      console.log('카카오 로그인 성공:', userData);
      
    } catch (error) {
      console.error('카카오 로그인 콜백 에러:', error);
      dispatch({ 
        type: 'LOGIN_FAILURE', 
        payload: '카카오 로그인에 실패했습니다.' 
      });
    }
  }, [dispatch, loginSuccess]);

  /**
   * 네이버 로그인 콜백 처리
   * 네이버 인증 코드를 받아서 로그인을 완료합니다.
   * @param {string} code - 네이버 인증 코드
   * @param {string} state - 네이버 상태값
   */
  const handleNaverCallback = useCallback(async (code: string, state: string) => {
    try {
      // 로그인 시작 상태로 설정
      dispatch({ type: 'LOGIN_START' });
      
      // 네이버 로그인 프로세스 실행
      const userData = await processNaverLogin(code, state);
      
      // 로그인 성공 처리
      loginSuccess(userData);
      
      // 성공 메시지 표시 (선택사항)
      console.log('네이버 로그인 성공:', userData);
      
    } catch (error) {
      console.error('네이버 로그인 콜백 에러:', error);
      dispatch({ 
        type: 'LOGIN_FAILURE', 
        payload: '네이버 로그인에 실패했습니다.' 
      });
    }
  }, [dispatch, loginSuccess]);

  /**
   * URL에서 인증 코드 추출
   * 현재 URL의 쿼리 파라미터에서 인증 코드를 추출합니다.
   * @returns {Object} 추출된 코드와 상태값
   */
  const extractAuthCode = useCallback(() => {
    if (typeof window === 'undefined') {
      return { code: null, state: null, error: null, errorDescription: null };
    }

    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const state = urlParams.get('state');
    const error = urlParams.get('error');
    const errorDescription = urlParams.get('error_description');
    
    return { code, state, error, errorDescription };
  }, []);

  /**
   * 인증 에러 처리
   * 소셜 로그인 중 발생한 에러를 처리합니다.
   * @param {string} error - 에러 코드
   * @param {string} errorDescription - 에러 설명
   */
  const handleAuthError = useCallback((error: string, errorDescription?: string) => {
    console.error('인증 에러:', error, errorDescription);
    
    let errorMessage = '로그인에 실패했습니다.';
    
    switch (error) {
      case 'access_denied':
        errorMessage = '로그인이 취소되었습니다.';
        break;
      case 'invalid_request':
        errorMessage = '잘못된 요청입니다.';
        break;
      case 'unauthorized_client':
        errorMessage = '인증되지 않은 클라이언트입니다.';
        break;
      case 'unsupported_response_type':
        errorMessage = '지원하지 않는 응답 타입입니다.';
        break;
      case 'server_error':
        errorMessage = '서버 오류가 발생했습니다.';
        break;
      case 'temporarily_unavailable':
        errorMessage = '일시적으로 서비스를 이용할 수 없습니다.';
        break;
      default:
        errorMessage = errorDescription || '알 수 없는 오류가 발생했습니다.';
    }
    
    dispatch({ 
      type: 'LOGIN_FAILURE', 
      payload: errorMessage 
    });
  }, [dispatch]);

  return {
    // 로그인 시작 함수들
    handleKakaoLogin,
    handleNaverLogin,
    
    // 콜백 처리 함수들
    handleKakaoCallback,
    handleNaverCallback,
    
    // 유틸리티 함수들
    extractAuthCode,
    handleAuthError,
  };
};

