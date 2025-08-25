import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import './DashboardPage.css';

/**
 * 대시보드 페이지 컴포넌트
 * 로그인 후 사용자가 볼 수 있는 메인 페이지입니다.
 */
const DashboardPage = () => {
  const { user, logout } = useAuth();

  /**
   * 로그아웃 처리
   */
  const handleLogout = () => {
    logout();
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-header-content">
          <h1 className="dashboard-title">Curae - 피부종양 진단</h1>
          <div className="user-info">
            {user?.profileImage && (
              <img 
                src={user.profileImage} 
                alt="프로필" 
                className="user-profile-image"
              />
            )}
            <span className="user-nickname">{user?.nickname || '사용자'}</span>
            <button onClick={handleLogout} className="logout-button">
              로그아웃
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="welcome-section">
            <h2>환영합니다!</h2>
            <p>AI 기반 피부종양 진단 시스템에 오신 것을 환영합니다.</p>
          </div>

          <div className="mode-selection">
            <h3>진단 모드를 선택해주세요</h3>
            
            <div className="mode-cards">
              <div className="mode-card">
                <div className="mode-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="#4CAF50">
                    <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H17c-.8 0-1.54.37-2.01 1l-1.99 2.5V18h-2v-8.5L9.01 9A2.5 2.5 0 0 0 7 8H5.46c-.8 0-1.54.37-2.01 1L.96 16.37A1.5 1.5 0 0 0 2.5 18H5v6h2v-6h3v6h2v-6h3v6h2z"/>
                  </svg>
                </div>
                <h4>의료진 모드</h4>
                <p>전문적인 진단 도구를 사용하여 정확한 분석을 제공합니다.</p>
                <button className="mode-button">의료진 모드 시작</button>
              </div>

              <div className="mode-card">
                <div className="mode-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="#2196F3">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </div>
                <h4>환자 모드</h4>
                <p>간편한 자가진단을 통해 빠른 결과를 확인할 수 있습니다.</p>
                <button className="mode-button">환자 모드 시작</button>
              </div>
            </div>
          </div>

          <div className="user-details">
            <h3>사용자 정보</h3>
            <div className="user-details-content">
              <p><strong>로그인 방식:</strong> {user?.provider === 'kakao' ? '카카오' : '네이버'}</p>
              <p><strong>이메일:</strong> {user?.email || '정보 없음'}</p>
              <p><strong>닉네임:</strong> {user?.nickname || '정보 없음'}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
