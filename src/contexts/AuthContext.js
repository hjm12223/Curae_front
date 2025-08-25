import React, { createContext, useContext, useReducer, useEffect } from 'react';

// 인증 상태 타입 정의
const AuthState = {
  isAuthenticated: false,    // 로그인 상태
  user: null,                // 사용자 정보
  loading: true,             // 로딩 상태
  error: null               // 에러 메시지
};

// 인증 액션 타입 정의
const AuthActionTypes = {
  LOGIN_START: 'LOGIN_START',           // 로그인 시작
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',       // 로그인 성공
  LOGIN_FAILURE: 'LOGIN_FAILURE',       // 로그인 실패
  LOGOUT: 'LOGOUT',                     // 로그아웃
  SET_LOADING: 'SET_LOADING',           // 로딩 상태 설정
  CLEAR_ERROR: 'CLEAR_ERROR'            // 에러 초기화
};

// 인증 리듀서 함수
const authReducer = (state, action) => {
  switch (action.type) {
    case AuthActionTypes.LOGIN_START:
      return {
        ...state,
        loading: true,
        error: null
      };
    
    case AuthActionTypes.LOGIN_SUCCESS:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        loading: false,
        error: null
      };
    
    case AuthActionTypes.LOGIN_FAILURE:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        loading: false,
        error: action.payload
      };
    
    case AuthActionTypes.LOGOUT:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        loading: false,
        error: null
      };
    
    case AuthActionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };
    
    case AuthActionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };
    
    default:
      return state;
  }
};

// AuthContext 생성
const AuthContext = createContext();

// AuthProvider 컴포넌트
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, AuthState);

  // 컴포넌트 마운트 시 로컬 스토리지에서 사용자 정보 복원
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const savedUser = localStorage.getItem('curae_user');
        const savedToken = localStorage.getItem('curae_token');
        
        if (savedUser && savedToken) {
          dispatch({
            type: AuthActionTypes.LOGIN_SUCCESS,
            payload: JSON.parse(savedUser)
          });
        }
      } catch (error) {
        console.error('인증 정보 복원 실패:', error);
        // 로컬 스토리지 클리어
        localStorage.removeItem('curae_user');
        localStorage.removeItem('curae_token');
      } finally {
        dispatch({ type: AuthActionTypes.SET_LOADING, payload: false });
      }
    };

    initializeAuth();
  }, []);

  // 로그인 성공 시 사용자 정보 저장
  const loginSuccess = (userData) => {
    localStorage.setItem('curae_user', JSON.stringify(userData));
    localStorage.setItem('curae_token', userData.accessToken);
    dispatch({
      type: AuthActionTypes.LOGIN_SUCCESS,
      payload: userData
    });
  };

  // 로그아웃 처리
  const logout = () => {
    localStorage.removeItem('curae_user');
    localStorage.removeItem('curae_token');
    dispatch({ type: AuthActionTypes.LOGOUT });
  };

  // 에러 초기화
  const clearError = () => {
    dispatch({ type: AuthActionTypes.CLEAR_ERROR });
  };

  const value = {
    ...state,
    loginSuccess,
    logout,
    clearError,
    dispatch
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// AuthContext 사용을 위한 커스텀 훅
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth는 AuthProvider 내부에서만 사용할 수 있습니다.');
  }
  return context;
};
