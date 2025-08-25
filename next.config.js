/** @type {import('next').NextConfig} */
const nextConfig = {
  // 환경 변수 설정
  env: {
    KAKAO_CLIENT_ID: process.env.KAKAO_CLIENT_ID,
    KAKAO_REDIRECT_URI: process.env.KAKAO_REDIRECT_URI,
    NAVER_CLIENT_ID: process.env.NAVER_CLIENT_ID,
    NAVER_REDIRECT_URI: process.env.NAVER_REDIRECT_URI,
    API_BASE_URL: process.env.API_BASE_URL,
  },
  
  // 이미지 도메인 설정 (소셜 로그인 프로필 이미지용)
  images: {
    domains: ['k.kakaocdn.net', 'ssl.pstatic.net'],
  },
  
  // API 라우트 설정
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: '/api/:path*',
      },
    ];
  },
};

module.exports = nextConfig;

