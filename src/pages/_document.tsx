import { Html, Head, Main, NextScript } from 'next/document';

/**
 * Next.js Document 컴포넌트
 * HTML 문서의 기본 구조를 정의합니다.
 */
export default function Document() {
  return (
    <Html lang="ko">
      <Head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#000000" />
        <meta
          name="description"
          content="AI 기반 피부종양 진단 의사결정 보조 시스템"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

