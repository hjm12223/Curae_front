import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Image from 'next/image';
import styles from './DashboardContent.module.css';

/**
 * 대시보드 콘텐츠 컴포넌트
 * 사용자 정보와 서비스 모드 선택을 제공합니다.
 */
const DashboardContent: React.FC = () => {
  // 컨텍스트에서 파생된 인증/로딩 상태를 직접 사용
  const { user, isAuthenticated, loading, logout } = useAuth();

  // 로딩 중이면 안내 문구 노출
  if (loading) {
    return (
      <div className={styles.container}>
        <main className={styles.main}>
          <section className={styles.welcomeSection}>
            <h2 className={styles.welcomeTitle}>접속 확인 중...</h2>
            <p className={styles.welcomeMessage}>잠시만 기다려주세요.</p>
          </section>
        </main>
      </div>
    );
  }

  // 미인증 상태는 페이지 레벨에서 리다이렉트 처리하므로 아무것도 렌더링하지 않음
  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => { logout(); };

  const handleModeSelect = (mode: string) => {
    console.log(`선택된 진단 모드: ${mode}`);
  };

  return (
    <div className={styles.container}>
      {/* 헤더 영역 */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <h1>Curae</h1>
          <span>AI 기반 피부 종양 진단</span>
        </div>

        {/* 사용자 정보 */}
        <div className={styles.userInfo}>
          <div className={styles.profile}>
            {user?.profileImage ? (
              <Image
                src={user.profileImage}
                alt="프로필 이미지"
                width={40}
                height={40}
                className={styles.profileImage}
              />
            ) : (
              <div className={styles.profilePlaceholder}>
                {(user?.name || 'U')?.charAt(0)}
              </div>
            )}
            <div className={styles.userDetails}>
              <span className={styles.userName}>{user?.name || '사용자'}</span>
              <span className={styles.userEmail}>{user?.email || ''}</span>
            </div>
          </div>

          {/* 로그아웃 버튼 */}
          <button className={styles.logoutButton} onClick={handleLogout} type="button">
            로그아웃
          </button>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className={styles.main}>
        {/* 환영 메시지 */}
        <section className={styles.welcomeSection}>
          <h2 className={styles.welcomeTitle}>안녕하세요, {user?.name || '사용자'}님!</h2>
          <p className={styles.welcomeMessage}>
            AI 기반 피부 종양 진단 서비스를 이용하실 수 있습니다.
            아래에서 원하시는 진단 모드를 선택해주세요.
          </p>
        </section>

        {/* 진단 모드 선택 */}
        <section className={styles.modeSection}>
          <h3 className={styles.sectionTitle}>진단 모드 선택</h3>
          <div className={styles.modeGrid}>
            <div className={styles.modeCard}>
              <div className={styles.modeIcon}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h4 className={styles.modeTitle}>실시간 진단</h4>
              <p className={styles.modeDescription}>카메라를 통해 실시간으로 피부 상태를 진단합니다.</p>
              <button className={styles.modeButton} onClick={() => handleModeSelect('realtime')} type="button">시작하기</button>
            </div>

            <div className={styles.modeCard}>
              <div className={styles.modeIcon}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M21 19V5C21 3.9 20.1 3 19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8.5 10C9.32843 10 10 9.32843 10 8.5C10 7.67157 9.32843 7 8.5 7C7.67157 7 7 7.67157 7 8.5C7 9.32843 7.67157 10 8.5 10Z" stroke="currentColor" strokeWidth="2" />
                  <path d="M21 15L16 10L5 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h4 className={styles.modeTitle}>이미지 업로드</h4>
              <p className={styles.modeDescription}>저장된 이미지를 업로드하여 진단을 받습니다.</p>
              <button className={styles.modeButton} onClick={() => handleModeSelect('upload')} type="button">시작하기</button>
            </div>

            <div className={styles.modeCard}>
              <div className={styles.modeIcon}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h4 className={styles.modeTitle}>진단 기록</h4>
              <p className={styles.modeDescription}>이전 진단 결과와 기록을 확인합니다.</p>
              <button className={styles.modeButton} onClick={() => handleModeSelect('history')} type="button">확인하기</button>
            </div>
          </div>
        </section>

        {/* 서비스 정보 */}
        <section className={styles.infoSection}>
          <div className={styles.infoCard}>
            <h4>서비스 안내</h4>
            <ul>
              <li>AI 진단은 참고용이며, 정확한 진단은 전문의와 상담하세요.</li>
              <li>개인정보는 안전하게 보호되며, 진단 목적으로만 사용됩니다.</li>
              <li>긴급한 증상이 있다면 즉시 병원을 방문하세요.</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardContent;
