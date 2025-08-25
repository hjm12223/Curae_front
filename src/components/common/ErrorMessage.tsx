import React from 'react';
import styles from './ErrorMessage.module.css';

// 에러 메시지 타입
type ErrorType = 'error' | 'warning' | 'info';

// 에러 메시지 props 인터페이스
interface ErrorMessageProps {
  /** 에러 메시지 내용 */
  message: string;
  /** 에러 타입 (기본값: error) */
  type?: ErrorType;
  /** 닫기 버튼 표시 여부 (기본값: true) */
  showCloseButton?: boolean;
  /** 닫기 버튼 클릭 핸들러 */
  onClose?: () => void;
  /** 추가 CSS 클래스 */
  className?: string;
}

/**
 * 에러 메시지 컴포넌트
 * 다양한 타입의 에러, 경고, 정보 메시지를 표시합니다.
 * @param {ErrorMessageProps} props - 컴포넌트 props
 */
const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  type = 'error',
  showCloseButton = true,
  onClose,
  className,
}) => {
  /**
   * 닫기 버튼 클릭 핸들러
   * onClose 함수가 제공된 경우 호출합니다.
   */
  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className={`${styles.container} ${styles[type]} ${className || ''}`}>
      {/* 에러 아이콘 */}
      <div className={styles.icon}>
        {type === 'error' && (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path d="M15 9L9 15M9 9L15 15" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}
        {type === 'warning' && (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M10.29 3.86L1.82 18A2 2 0 003.17 21H20.83A2 2 0 0022.18 18L13.71 3.86A2 2 0 0010.29 3.86Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path d="M12 9V13M12 17H12.01" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}
        {type === 'info' && (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path d="M12 16V12M12 8H12.01" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}
      </div>

      {/* 에러 메시지 */}
      <div className={styles.content}>
        <p className={styles.message}>{message}</p>
      </div>

      {/* 닫기 버튼 */}
      {showCloseButton && (
        <button
          className={styles.closeButton}
          onClick={handleClose}
          type="button"
          aria-label="메시지 닫기"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;

