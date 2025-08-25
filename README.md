# Curae - AI 기반 피부 종양 진단 서비스

Next.js로 구축된 AI 기반 피부 종양 진단 웹 애플리케이션입니다. 카카오와 네이버 소셜 로그인을 지원하며, 실시간 진단과 이미지 업로드 진단 기능을 제공합니다.

## 🚀 주요 기능

- **소셜 로그인**: 카카오, 네이버 OAuth 2.0 지원
- **실시간 진단**: 카메라를 통한 실시간 피부 상태 진단
- **이미지 업로드**: 저장된 이미지를 통한 진단
- **진단 기록**: 이전 진단 결과 확인
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 지원
- **다크 모드**: 시스템 설정에 따른 자동 다크 모드 지원

## 🛠 기술 스택

- **프레임워크**: Next.js 14
- **언어**: TypeScript
- **스타일링**: CSS Modules
- **상태 관리**: React Context API + useReducer
- **인증**: OAuth 2.0 (카카오, 네이버)
- **이미지 최적화**: Next.js Image 컴포넌트
- **API**: Next.js API Routes

## 📁 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── auth/           # 인증 관련 컴포넌트
│   │   ├── LoginScreen.tsx
│   │   └── LoginScreen.module.css
│   ├── common/         # 공통 컴포넌트
│   │   ├── LoadingSpinner.tsx
│   │   ├── LoadingSpinner.module.css
│   │   ├── ErrorMessage.tsx
│   │   └── ErrorMessage.module.css
│   └── dashboard/      # 대시보드 컴포넌트
│       ├── DashboardContent.tsx
│       └── DashboardContent.module.css
├── contexts/           # React Context
│   └── AuthContext.tsx
├── hooks/              # 커스텀 훅
│   └── useSocialLogin.ts
├── lib/                # 유틸리티 함수
│   └── authService.ts
├── pages/              # Next.js 페이지
│   ├── api/           # API 라우트
│   │   └── auth/
│   │       ├── kakao/
│   │       │   └── login.ts
│   │       └── naver/
│   │           └── login.ts
│   ├── auth/          # 인증 콜백 페이지
│   │   ├── kakao/
│   │   │   └── callback.tsx
│   │   └── naver/
│   │       └── callback.tsx
│   ├── _app.tsx       # 앱 래퍼
│   ├── _document.tsx  # HTML 문서
│   ├── index.tsx      # 홈페이지
│   └── dashboard.tsx  # 대시보드
└── styles/            # 전역 스타일
    └── globals.css
```

## 🚀 시작하기

### 1. 저장소 클론

```bash
git clone <repository-url>
cd Curae_front
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경 변수 설정

`env.example` 파일을 복사하여 `.env.local` 파일을 생성하고 필요한 값들을 설정하세요:

```bash
cp env.example .env.local
```

#### 카카오 로그인 설정

1. [카카오 개발자 센터](https://developers.kakao.com/)에서 애플리케이션을 생성
2. 플랫폼 > Web 플랫폼 등록
3. 카카오 로그인 활성화
4. Redirect URI 설정: `http://localhost:3000/auth/kakao/callback`
5. JavaScript 키와 REST API 키를 환경 변수에 설정

#### 네이버 로그인 설정

1. [네이버 개발자 센터](https://developers.naver.com/)에서 애플리케이션을 생성
2. 서비스 URL 설정: `http://localhost:3000`
3. Callback URL 설정: `http://localhost:3000/auth/naver/callback`
4. Client ID와 Client Secret을 환경 변수에 설정

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 애플리케이션을 확인하세요.

## 📝 사용법

### 로그인

1. 홈페이지에서 카카오 또는 네이버 로그인 버튼 클릭
2. 소셜 로그인 페이지에서 인증 완료
3. 대시보드로 자동 리다이렉트

### 진단 모드 선택

대시보드에서 다음 중 하나를 선택할 수 있습니다:

- **실시간 진단**: 카메라를 통한 실시간 피부 상태 진단
- **이미지 업로드**: 저장된 이미지를 업로드하여 진단
- **진단 기록**: 이전 진단 결과 확인

## 🔧 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린트 검사
npm run lint
```

## 🌐 배포

### Vercel 배포 (권장)

1. [Vercel](https://vercel.com)에 계정 생성
2. GitHub 저장소 연결
3. 환경 변수 설정
4. 자동 배포

### 다른 플랫폼

```bash
# 빌드
npm run build

# 정적 파일 생성 (선택사항)
npm run export
```

## 🔒 보안

- 모든 API 키는 환경 변수로 관리
- HTTPS 사용 권장
- CORS 설정 필요
- 사용자 데이터 암호화 저장

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 지원

문제가 있거나 질문이 있으시면 이슈를 생성해 주세요.

## 🙏 감사의 말

- [Next.js](https://nextjs.org/) - React 프레임워크
- [카카오 개발자 센터](https://developers.kakao.com/) - 소셜 로그인 API
- [네이버 개발자 센터](https://developers.naver.com/) - 소셜 로그인 API
