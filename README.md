# 호모 데우스 (Homo Deus)

> AI 아포칼립스 배경의 텍스트 기반 교육 게임

## 🎮 프로젝트 소개

"호모 데우스"는 토스 앱인토스 플랫폼에서 실행되는 교육용 시뮬레이션 게임입니다.
사용자는 AI가 지배하는 미래 세계에서 스토리를 따라가며 다양한 미래 기술을 학습합니다.

### 주요 특징
- 📖 **15개 챕터** - 각성, 의심, 반란, 진실 4개 페이즈
- 🎯 **능력치 시스템** - 생존 능력, AI 적응력, 인간성 지표
- 📰 **뉴스 이벤트** - 실시간 시장 변동 시뮬레이션
- 📚 **용어 도감** - 50개 미래 기술 용어 수집
- 🤖 **AI 생성 엔딩** - 플레이어 선택에 따른 커스텀 엔딩

## 🛠️ 기술 스택

- **Framework**: Vite + Vanilla JS
- **SDK**: Apps-in-Toss Granite SDK
- **Style**: DOS 터미널 스타일 (CRT 효과)
- **Font**: VT323, IBM Plex Mono

## 📦 설치 및 실행

### 의존성 설치
\`\`\`bash
npm install
\`\`\`

### 개발 서버 실행
\`\`\`bash
npm run dev
# 또는
granite dev
\`\`\`

### 빌드
\`\`\`bash
npm run build
\`\`\`

### 배포
\`\`\`bash
ait deploy
\`\`\`

## 🎯 개발 현황

### ✅ 완료
- [x] 프로젝트 초기화
- [x] Granite SDK 설정
- [x] DOS 터미널 UI
- [x] 면책 고지 화면
- [x] Chapter 1 프로토타입

### 🚧 진행 중
- [ ] 전체 챕터 콘텐츠 작성
- [ ] 뉴스 이벤트 시스템
- [ ] 용어 도감 시스템
- [ ] 능력치 관리 시스템
- [ ] AI 엔딩 생성

## 📂 프로젝트 구조

\`\`\`
next-tech-edu/
├── src/
│   ├── main.js              # 앱 진입점
│   └── styles/
│       ├── dos.css          # DOS 스타일
│       ├── terminal.css     # 터미널
│       └── animations.css   # 애니메이션
├── public/
│   └── data/               # 게임 데이터 (예정)
├── index.html
├── package.json
├── granite.config.ts       # Granite 설정
└── vite.config.js
\`\`\`

## ⚠️ 컴플라이언스

본 게임은 **교육 및 엔터테인먼트 목적**의 시뮬레이션입니다.
- ✗ 실제 투자 권유가 아닙니다
- ✗ 게임 내 모든 자산은 가상입니다
- ✗ 실제 금융 상품과 무관합니다
- ✓ 미래 기술 학습이 주 목적입니다

## 📝 라이선스

ISC
