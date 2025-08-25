import React from 'react';
import { useSocialLogin } from '@/hooks/useSocialLogin';
import styles from './LoginScreen.module.css';

/**
 * 로그인 화면 컴포넌트
 * 카카오와 네이버 소셜 로그인 버튼을 제공합니다.
 */
const LoginScreen: React.FC = () => {
  const { handleKakaoLogin, handleNaverLogin } = useSocialLogin();

  return (
    <div className={styles.container}>
      {/* 메인 로그인 카드 */}
      <div className={styles.loginCard}>
        {/* 로고 및 제목 영역 */}
        <div className={styles.header}>
          <div className={styles.logo}>
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="30" cy="30" r="28" stroke="#4F46E5" strokeWidth="4" />
              <path d="M20 25C20 22.2386 22.2386 20 25 20H35C37.7614 20 40 22.2386 40 25V35C40 37.7614 37.7614 40 35 40H25C22.2386 40 20 37.7614 20 35V25Z" fill="#4F46E5" />
              <path d="M25 30C25 27.2386 27.2386 25 30 25C32.7614 25 35 27.2386 35 30C35 32.7614 32.7614 35 30 35C27.2386 35 25 32.7614 25 30Z" fill="white" />
            </svg>
          </div>
          <h1 className={styles.title}>Curae</h1>
          <p className={styles.subtitle}>AI 기반 피부 종양 진단 서비스</p>
        </div>

        {/* 소셜 로그인 버튼들 */}
        <div className={styles.loginButtons}>
          <button className={`${styles.socialButton} ${styles.kakaoButton}`} onClick={handleKakaoLogin} type="button">
            <div className={styles.buttonContent}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3C6.48 3 2 6.48 2 12C2 15.54 4.5 18.5 8 19.5L7 22C6.5 22.5 7 23 7.5 22.5L10.5 20C11 20 11.5 20 12 20C17.52 20 22 16.52 22 12C22 6.48 17.52 3 12 3Z" fill="currentColor" />
              </svg>
              <span>카카오로 시작하기</span>
            </div>
          </button>

          <button className={`${styles.socialButton} ${styles.naverButton}`} onClick={handleNaverLogin} type="button">
            <div className={styles.buttonContent}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.273 12.845L7.376 0H0V24H7.727V11.155L16.624 24H24V0H16.273V12.845Z" fill="currentColor" />
              </svg>
              <span>네이버로 시작하기</span>
            </div>
          </button>
        </div>

        {/* 서비스 설명 */}
        <div className={styles.description}>
          <p>로그인하여 AI 기반 피부 종양 진단 서비스를 이용하세요.</p>
          <p className={styles.disclaimer}>* 개인정보는 안전하게 보호되며, 진단 목적으로만 사용됩니다.</p>
        </div>
      </div>

      {/* 배경 장식 요소들 */}
      <div className={styles.backgroundDecoration}>
        <div className={styles.circle1}></div>
        <div className={styles.circle2}></div>
        <div className={styles.circle3}></div>
      </div>
    </div>
  );
};

export default LoginScreen;

