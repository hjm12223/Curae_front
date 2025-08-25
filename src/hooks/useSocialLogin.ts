import { useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import {
  getKakaoLoginUrl,
  getNaverLoginUrl,
  sendOauthLoginRequest,
} from '@/lib/authService';

// 클라이언트에서 접근 가능한 쿠키 저장 (백엔드가 HttpOnly로 내려주지 않는 경우에만 사용)
function setAccessTokenCookie(token: string, days = 1) {
  try {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = `expires=${date.toUTCString()}`;
    // 참고: HttpOnly는 JS에서 설정할 수 없으므로 백엔드에서 Set-Cookie로 설정하는 것이 바람직함
    document.cookie = `accessToken=${token}; ${expires}; path=/; SameSite=Lax`;
  } catch {
    // noop
  }
}

export const useSocialLogin = () => {
  const { loginSuccess, dispatch } = useAuth();

  const handleKakaoLogin = useCallback(() => {
    try {
      dispatch({ type: 'LOGIN_START' });
      const loginUrl = getKakaoLoginUrl();
      window.location.href = loginUrl;
    } catch (error) {
      console.error('카카오 로그인 시작 에러:', error);
      dispatch({ type: 'LOGIN_FAILURE', payload: '카카오 로그인을 시작할 수 없습니다.' });
    }
  }, [dispatch]);

  const handleNaverLogin = useCallback(() => {
    try {
      dispatch({ type: 'LOGIN_START' });
      const loginUrl = getNaverLoginUrl();
      window.location.href = loginUrl;
    } catch (error) {
      console.error('네이버 로그인 시작 에러:', error);
      dispatch({ type: 'LOGIN_FAILURE', payload: '네이버 로그인을 시작할 수 없습니다.' });
    }
  }, [dispatch]);

  // 백엔드에 code만 전달하여 토큰 교환 및 로그인 처리
  const handleKakaoCallback = useCallback(async (code: string) => {
    try {
      dispatch({ type: 'LOGIN_START' });

      // 백엔드 전송 (AuthTokenDto { accessToken })
      const backend = await sendOauthLoginRequest('KAKAO', code);
      const accessToken: string | undefined = backend?.accessToken;

      // 백엔드가 HttpOnly 쿠키로 내려주지 않는 환경 대비: 프런트에서 쿠키로 저장 (Optional Fallback)
      if (accessToken) {
        setAccessTokenCookie(accessToken);
      }

      // 최소 사용자 정보 구성 (백엔드 별도 사용자 API가 있다면 이후 교체)
      const userData = {
        provider: 'kakao',
        name: '카카오 사용자',
        email: '',
        profileImage: '',
        accessToken, // 백엔드 토큰
      } as any;

      loginSuccess(userData);
      console.log('카카오 로그인 성공(백엔드):', userData);
    } catch (error) {
      console.error('카카오 로그인 콜백 에러:', error);
      dispatch({ type: 'LOGIN_FAILURE', payload: '카카오 로그인에 실패했습니다.' });
    }
  }, [dispatch, loginSuccess]);

  const handleNaverCallback = useCallback(async (code: string, _state: string) => {
    try {
      dispatch({ type: 'LOGIN_START' });

      const backend = await sendOauthLoginRequest('NAVER', code);
      const accessToken: string | undefined = backend?.accessToken;
      if (accessToken) {
        setAccessTokenCookie(accessToken);
      }

      const userData = {
        provider: 'naver',
        name: '네이버 사용자',
        email: '',
        profileImage: '',
        accessToken,
      } as any;

      loginSuccess(userData);
      console.log('네이버 로그인 성공(백엔드):', userData);
    } catch (error) {
      console.error('네이버 로그인 콜백 에러:', error);
      dispatch({ type: 'LOGIN_FAILURE', payload: '네이버 로그인에 실패했습니다.' });
    }
  }, [dispatch, loginSuccess]);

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

  const handleAuthError = useCallback((error: string, errorDescription?: string) => {
    console.error('인증 에러:', error, errorDescription);
    let errorMessage = '로그인에 실패했습니다.';
    switch (error) {
      case 'access_denied': errorMessage = '로그인이 취소되었습니다.'; break;
      case 'invalid_request': errorMessage = '잘못된 요청입니다.'; break;
      case 'unauthorized_client': errorMessage = '인증되지 않은 클라이언트입니다.'; break;
      case 'unsupported_response_type': errorMessage = '지원하지 않는 응답 타입입니다.'; break;
      case 'server_error': errorMessage = '서버 오류가 발생했습니다.'; break;
      case 'temporarily_unavailable': errorMessage = '일시적으로 서비스를 이용할 수 없습니다.'; break;
      default: errorMessage = errorDescription || '알 수 없는 오류가 발생했습니다.';
    }
    dispatch({ type: 'LOGIN_FAILURE', payload: errorMessage });
  }, [dispatch]);

  return { handleKakaoLogin, handleNaverLogin, handleKakaoCallback, handleNaverCallback, extractAuthCode, handleAuthError };
};

