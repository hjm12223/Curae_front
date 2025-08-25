import React from 'react';
import styles from './LoadingSpinner.module.css';

// 로딩 스피너 크기 타입
type SpinnerSize = 'small' | 'medium' | 'large';

// 로딩 스피너 색상 타입
type SpinnerColor = 'primary' | 'secondary' | 'white';

// 로딩 스피너 props 인터페이스
interface LoadingSpinnerProps {
  /** 스피너 크기 (기본값: medium) */
  size?: SpinnerSize;
  /** 스피너 색상 (기본값: primary) */
  color?: SpinnerColor;
  /** 전체 화면을 덮을지 여부 (기본값: false) */
  fullScreen?: boolean;
  /** 로딩 메시지 */
  message?: string;
  /** 추가 CSS 클래스 */
  className?: string;
}

/**
 * 로딩 스피너 컴포넌트
 * 다양한 크기와 색상의 로딩 애니메이션을 제공합니다.
 * @param {LoadingSpinnerProps} props - 컴포넌트 props
 */
const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'medium',
  color = 'primary',
  fullScreen = false,
  message,
  className,
}) => {
  // 전체 화면 모드인 경우
  if (fullScreen) {
    return (
      <div className={`${styles.fullScreenOverlay} ${className || ''}`}>
        <div className={styles.fullScreenContent}>
          <div className={`${styles.spinner} ${styles[size]} ${styles[color]}`}>
            <div className={styles.spinnerRing}></div>
            <div className={styles.spinnerRing}></div>
            <div className={styles.spinnerRing}></div>
          </div>
          {message && <p className={styles.message}>{message}</p>}
        </div>
      </div>
    );
  }

  // 일반 모드
  return (
    <div className={`${styles.container} ${className || ''}`}>
      <div className={`${styles.spinner} ${styles[size]} ${styles[color]}`}>
        <div className={styles.spinnerRing}></div>
        <div className={styles.spinnerRing}></div>
        <div className={styles.spinnerRing}></div>
      </div>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
};

export default LoadingSpinner;

