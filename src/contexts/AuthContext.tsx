import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';

// 사용자 정보 타입 정의
export interface User {
  id: string;
  email: string;
  name: string;
  profileImage?: string;
  provider: string; // 'kakao' | 'naver' 대신 string으로 변경
  accessToken?: string;
}

// 인증 상태 타입 정의
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// 인증 액션 타입 정의
export type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'CLEAR_ERROR' };

// 초기 상태 정의
const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

// 인증 리듀서 함수
/**
 * 인증 상태를 관리하는 리듀서 함수
 * 로그인 시작, 성공, 실패, 로그아웃 등의 액션을 처리합니다.
 * @param {AuthState} state - 현재 인증 상태
 * @param {AuthAction} action - 수행할 액션
 * @returns {AuthState} 새로운 인증 상태
 */
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
      };
    
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      };
    
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };
    
    default:
      return state;
  }
};

// 인증 컨텍스트 생성
const AuthContext = createContext<{
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
  loginSuccess: (user: User) => void;
  logout: () => void;
  clearError: () => void;
} | undefined>(undefined);

// 쿠키 관련 함수
const getCookie = (name: string): string | null => {
  if (typeof document === 'undefined') return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()!.split(';').shift() || null;
  return null;
};

// 인증 프로바이더 컴포넌트
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * 인증 상태를 제공하는 프로바이더 컴포넌트
 * 전체 앱에서 인증 상태를 관리하고 공유합니다.
 * @param {ReactNode} children - 자식 컴포넌트들
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  /**
   * 로그인 성공 처리 함수
   * 사용자 정보를 저장하고 인증 상태를 업데이트합니다.
   * @param {User} user - 로그인한 사용자 정보
   */
  const loginSuccess = (user: User) => {
    // 로컬 스토리지에 사용자 정보 저장
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(user));
    }
    
    // 인증 상태 업데이트
    dispatch({ type: 'LOGIN_SUCCESS', payload: user });
  };

  /**
   * 로그아웃 처리 함수
   * 사용자 정보를 삭제하고 인증 상태를 초기화합니다.
   */
  const logout = () => {
    // 로컬 스토리지에서 사용자 정보 삭제
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
    }
    
    // 인증 상태 초기화
    dispatch({ type: 'LOGOUT' });
  };

  /**
   * 에러 메시지 초기화 함수
   * 현재 표시된 에러 메시지를 제거합니다.
   */
  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  // 컴포넌트 마운트 시 로컬 스토리지에서 사용자 정보 복원
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const savedUser = localStorage.getItem('user');
    
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser) as User;
        dispatch({ type: 'LOGIN_SUCCESS', payload: user });
        return;
      } catch (error) {
        console.error('저장된 사용자 정보 파싱 에러:', error);
        // 잘못된 데이터가 있으면 삭제
        localStorage.removeItem('user');
      }
    }
    // 사용자 정보가 없더라도 accessToken 쿠키가 있으면 인증된 것으로 간주
    const cookieToken = getCookie('accessToken');
    if (cookieToken && !state.isAuthenticated) {
      const minimalUser: User = {
        id: 'cookie-user',
        email: '',
        name: '사용자',
        provider: 'cookie',
        accessToken: cookieToken,
      };
      dispatch({ type: 'LOGIN_SUCCESS', payload: minimalUser });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = {
    state,
    dispatch,
    loginSuccess,
    logout,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * 인증 컨텍스트를 사용하기 위한 커스텀 훅
 * 컴포넌트에서 인증 상태와 함수들을 쉽게 사용할 수 있도록 합니다.
 * @returns {Object} 인증 상태와 함수들
 * @throws {Error} AuthProvider 외부에서 사용할 경우 에러 발생
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth는 AuthProvider 내부에서만 사용할 수 있습니다.');
  }
  
  // 쿠키 기반 파생 인증 상태
  const cookieToken = getCookie('accessToken');
  const derivedAuthenticated = context.state.isAuthenticated || !!cookieToken;
  const derivedLoading = context.state.isLoading && !derivedAuthenticated;
  return {
    ...context.state,
    dispatch: context.dispatch,
    loginSuccess: context.loginSuccess,
    logout: context.logout,
    clearError: context.clearError,
    loading: derivedLoading,
    isAuthenticated: derivedAuthenticated,
    error: context.state.error,
  };
};

