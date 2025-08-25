// 환경 변수에서 API 설정 가져오기 (클라이언트에서 접근 가능한 키는 NEXT_PUBLIC_* 사용)
const KAKAO_CLIENT_ID = process.env.NEXT_PUBLIC_KAKAO_CLIENT_ID || process.env.KAKAO_CLIENT_ID || 'your_kakao_client_id_here';
const KAKAO_REDIRECT_URI = process.env.NEXT_PUBLIC_KAKAO_REDIRECT_URI || process.env.KAKAO_REDIRECT_URI || 'http://localhost:3000/auth/kakao/callback';
const NAVER_CLIENT_ID = process.env.NEXT_PUBLIC_NAVER_CLIENT_ID || process.env.NAVER_CLIENT_ID || 'your_naver_client_id_here';
const NAVER_REDIRECT_URI = process.env.NEXT_PUBLIC_NAVER_REDIRECT_URI || process.env.NAVER_REDIRECT_URI || 'http://localhost:3000/auth/naver/callback';

/**
 * 카카오 로그인 URL 생성
 * @returns {string} 카카오 로그인 URL
 */
export const getKakaoLoginUrl = () => {
  const kakaoAuthUrl = 'https://kauth.kakao.com/oauth/authorize';
  const params = new URLSearchParams({
    client_id: KAKAO_CLIENT_ID,
    redirect_uri: KAKAO_REDIRECT_URI,
    response_type: 'code',
    scope: 'profile_nickname,profile_image,account_email'
  });

  const loginUrl = `${kakaoAuthUrl}?${params.toString()}`;
  console.log('[KakaoLogin] Generated Login URL:', loginUrl); // 디버깅을 위한 로그 추가
  return loginUrl;
};

/**
 * 네이버 로그인 URL 생성
 * @returns {string} 네이버 로그인 URL
 */
export const getNaverLoginUrl = () => {
  const naverAuthUrl = 'https://nid.naver.com/oauth2.0/authorize';
  const state = Math.random().toString(36).substr(2, 11); // CSRF 방지를 위한 랜덤 상태값
  
  // 상태값을 세션 스토리지에 저장
  if (typeof window !== 'undefined') {
    sessionStorage.setItem('naver_state', state);
  }
  
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: NAVER_CLIENT_ID,
    redirect_uri: NAVER_REDIRECT_URI,
    state: state
  });
  
  return `${naverAuthUrl}?${params.toString()}`;
};

/**
 * 카카오 인증 코드로 액세스 토큰 요청
 * @param {string} code - 카카오 인증 코드
 * @returns {Promise<Object>} 토큰 정보
 */
export const getKakaoAccessToken = async (code: string) => {
  try {
    // 클라이언트에서 직접 카카오 토큰 엔드포인트를 호출하지 않고 서버 라우트를 통해 client_secret 포함
    const response = await fetch('/api/auth/kakao/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err?.error_description || '카카오 토큰 요청 실패');
    }

    return await response.json();
  } catch (error) {
    console.error('카카오 토큰 요청 에러:', error);
    throw error;
  }
};

/**
 * 카카오 사용자 정보 요청
 * @param {string} accessToken - 카카오 액세스 토큰
 * @returns {Promise<Object>} 사용자 정보
 */
export const getKakaoUserInfo = async (accessToken: string) => {
  try {
    const response = await fetch('https://kapi.kakao.com/v2/user/me', {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('카카오 사용자 정보 요청 실패 응답:', errorData);
      throw new Error(`카카오 사용자 정보 요청 실패: ${errorData.msg || response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('카카오 사용자 정보 요청 에러:', error);
    throw error;
  }
};

/**
 * 네이버 인증 코드로 액세스 토큰 요청
 * @param {string} code - 네이버 인증 코드
 * @param {string} state - 네이버 상태값
 * @returns {Promise<Object>} 토큰 정보
 */
export const getNaverAccessToken = async (code: string, state: string) => {
  try {
    const response = await fetch('https://nid.naver.com/oauth2.0/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: NAVER_CLIENT_ID,
        client_secret: '', // 네이버는 client_secret이 필요하지 않음
        code: code,
        state: state,
      }),
    });

    if (!response.ok) {
      throw new Error('네이버 토큰 요청 실패');
    }

    return await response.json();
  } catch (error) {
    console.error('네이버 토큰 요청 에러:', error);
    throw error;
  }
};

/**
 * 네이버 사용자 정보 요청
 * @param {string} accessToken - 네이버 액세스 토큰
 * @returns {Promise<Object>} 사용자 정보
 */
export const getNaverUserInfo = async (accessToken: string) => {
  try {
    const response = await fetch('https://openapi.naver.com/v1/nid/me', {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error('네이버 사용자 정보 요청 실패');
    }

    return await response.json();
  } catch (error) {
    console.error('네이버 사용자 정보 요청 에러:', error);
    throw error;
  }
};

/**
 * 백엔드 서버에 소셜 로그인 정보 전송
 * @param {string} provider - 로그인 제공자 ('kakao' 또는 'naver')
 * @param {Object} userData - 사용자 데이터
 * @returns {Promise<Object>} 서버 응답
 */
export const sendSocialLoginToServer = async (provider: string, userData: any) => {
  try {
    const response = await fetch(`/api/auth/${provider}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error('서버 로그인 요청 실패');
    }

    return await response.json();
  } catch (error) {
    console.error('서버 로그인 요청 에러:', error);
    throw error;
  }
};

/**
 * 카카오 로그인 전체 프로세스
 * @param {string} code - 카카오 인증 코드
 * @returns {Promise<Object>} 로그인 결과
 */
export const processKakaoLogin = async (code: string) => {
  try {
    console.log('[KakaoLogin] Step 1: code', code);
    console.log('[KakaoLogin] Step 1: KAKAO_CLIENT_ID', KAKAO_CLIENT_ID);
    console.log('[KakaoLogin] Step 1: KAKAO_REDIRECT_URI', KAKAO_REDIRECT_URI);
    // 1. 카카오 액세스 토큰 요청
    const tokenData = await getKakaoAccessToken(code);
    console.log('[KakaoLogin] Step 2: tokenData', tokenData);
    
    // 2. 카카오 사용자 정보 요청
    const userInfo = await getKakaoUserInfo(tokenData.access_token);
    console.log('[KakaoLogin] Step 3: userInfo', userInfo);
    
    // 3. 사용자 데이터 정리
    const userData = {
      id: userInfo.id?.toString() || '', // User 타입에 필요한 id 추가
      name: userInfo.kakao_account?.profile?.nickname || userInfo.properties?.nickname || '', // User 타입에 필요한 name 추가
      provider: 'kakao',
      providerId: userInfo.id?.toString() || '',
      email: userInfo.kakao_account?.email || '',
      nickname: userInfo.kakao_account?.profile?.nickname || userInfo.properties?.nickname || '', // 닉네임 정보는 kakao_account.profile.nickname에서 가져오는 것이 더 정확
      profileImage: userInfo.kakao_account?.profile?.profile_image_url || userInfo.properties?.profile_image || '', // 프로필 이미지도 kakao_account.profile.profile_image_url에서 가져오는 것이 더 정확
      accessToken: tokenData.access_token,
      refreshToken: tokenData.refresh_token,
    };
    console.log('[KakaoLogin] Step 4: userData', userData);
    
    // 4. 백엔드 서버에 전송
    try {
      const serverResponse = await sendSocialLoginToServer('kakao', userData);
      console.log('[KakaoLogin] Step 5: serverResponse', serverResponse);
      // serverResponse는 백엔드 처리 결과이므로, User 타입에 맞게 userData만 반환
      return userData;
    } catch (serverError) {
      console.warn('서버 연동 실패, 로컬 로그인으로 진행:', serverError);
      return userData;
    }
  } catch (error) {
    console.error('카카오 로그인 프로세스 에러:', error);
    throw error;
  }
};

/**
 * 네이버 로그인 전체 프로세스
 * @param {string} code - 네이버 인증 코드
 * @param {string} state - 네이버 상태값
 * @returns {Promise<Object>} 로그인 결과
 */
export const processNaverLogin = async (code: string, state: string) => {
  try {
    // 1. 네이버 액세스 토큰 요청
    const tokenData = await getNaverAccessToken(code, state);
    
    // 2. 네이버 사용자 정보 요청
    const userInfo = await getNaverUserInfo(tokenData.access_token);
    
    // 3. 사용자 데이터 정리
    const userData = {
      provider: 'naver',
      providerId: userInfo.response.id,
      email: userInfo.response.email || '',
      nickname: userInfo.response.nickname || '',
      profileImage: userInfo.response.profile_image || '',
      accessToken: tokenData.access_token,
      refreshToken: tokenData.refresh_token,
    };
    
    // 4. 백엔드 서버에 전송
    try {
      const serverResponse = await sendSocialLoginToServer('naver', userData);
      return { ...userData, serverData: serverResponse };
    } catch (serverError) {
      console.warn('서버 연동 실패, 로컬 로그인으로 진행:', serverError);
      return userData;
    }
  } catch (error) {
    console.error('네이버 로그인 프로세스 에러:', error);
    throw error;
  }
};

const API_BASE_URL = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';

export const sendOauthLoginRequest = async (provider: 'KAKAO' | 'NAVER', code: string) => {
  const url = `${API_BASE_URL.replace(/\/$/, '')}/api/v1/auth/login`;
  const payload = { code, socialProvider: provider } as const;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    credentials: 'include',
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data?.message || data?.error_description || `백엔드 로그인 실패 (${response.status})`;
    throw new Error(message);
  }
  return data;
};

