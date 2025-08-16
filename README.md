# 🧗‍♀️ ClimbStore - 클라이밍 용품 판매 사이트

클라이밍 장비 전문 온라인 쇼핑몰 프로젝트입니다.

## 📋 프로젝트 개요

ClimbStore는 클라이밍 애호가들을 위한 전문 장비 판매 사이트로, 안전하고 품질 좋은 클라이밍 장비를 제공합니다.

## 🛠️ 기술 스택

### 프론트엔드
- **Next.js 14** - React 프레임워크
- **TypeScript** - 타입 안전성
- **Tailwind CSS** - 스타일링
- **정적 HTML** - 개발 중 테스트용

### 백엔드
- **Node.js** - 서버 런타임
- **Express.js** - 웹 프레임워크
- **TypeScript** - 타입 안전성
- **Winston** - 로깅

### 데이터베이스
- **PostgreSQL** - 주 데이터베이스
- **Redis** - 캐싱 및 세션

### 배포 및 인프라
- **Docker** - 컨테이너화
- **Docker Compose** - 멀티 서비스 관리
- **Nginx** - 리버스 프록시

## 🚀 실행 방법

### 1. 간단 실행 (Python 스크립트 사용)
```bash
cd climbing-store
python3 run-simple.py
```
- 프론트엔드: http://localhost:3000
- 백엔드 API: http://localhost:8000

### 2. Docker 실행 (향후 지원)
```bash
cd climbing-store
docker-compose up
```

## 🛍️ 주요 기능

### ✅ 구현 완료
- **제품 카탈로그** - 클라이밍 장비 카테고리별 분류
- **장바구니 시스템** - 제품 추가, 수량 조절, 삭제
- **사용자 인증** - 로그인/로그아웃 기능
- **검색 기능** - 제품 검색
- **반응형 디자인** - 모바일 친화적 UI
- **알림 시스템** - 사용자 피드백

### 🚧 개발 중
- **결제 시스템** - 온라인 결제 통합
- **주문 관리** - 주문 내역 및 배송 추적
- **리뷰 시스템** - 제품 리뷰 및 평점

## 📦 제품 카테고리

1. **등반 장비** 🧗‍♀️
   - 하네스, 헬멧, 클라이밍 슈즈

2. **로프 & 확보장비** 🪢
   - 다이나믹 로프, 카라비너, 퀵드로우

3. **인공암벽용품** 🏔️
   - 홀드, 매트, 초크

4. **의류 & 액세서리** 👕
   - 클라이밍 전용 의류

## 🔧 개발 과정 및 해결된 문제

### 1단계: 기획 및 설계
- 클라이밍 용품 시장 분석
- 기술 스택 선정
- UI/UX 디자인 구상

### 2단계: 개발 환경 구축
- Docker 컨테이너 설정
- 데이터베이스 스키마 설계
- 개발 환경 최적화

### 3단계: 백엔드 개발
- Express.js API 서버 구축
- PostgreSQL 데이터베이스 연결
- 인증 시스템 구현

### 4단계: 프론트엔드 개발
- Next.js 기반 웹 애플리케이션
- Tailwind CSS로 스타일링
- JavaScript로 쇼핑몰 기능 구현

### 5단계: 문제 해결 및 최적화

#### 🐛 주요 해결 이슈

**1. Docker 환경 이슈**
- **문제**: WSL 환경에서 Docker 미설치로 접속 불가
- **해결**: Python HTTP 서버 스크립트(`run-simple.py`) 개발하여 로컬 환경에서 실행

**2. Next.js 안정성 문제**
- **문제**: Next.js 서버가 반복적으로 크래시
- **해결**: 정적 HTML(`test.html`) 버전으로 임시 대체하여 UI 테스트 진행

**3. TypeScript 컴파일 오류**
- **문제**: 백엔드 라우트 핸들러에서 반환 타입 누락으로 컴파일 실패
- **해결**: 모든 라우트 핸들러에 `: void` 반환 타입 명시

**4. 장바구니 UI 위치 문제** ⭐ **핵심 해결**
- **문제**: 장바구니 모달이 화면 하단에 나타나서 사용성 저하
- **해결**: `store.js:139-372`에서 완전한 인라인 스타일 적용
```javascript
// 해결된 CSS 스타일
position: fixed; 
top: 0; 
left: 0; 
width: 100%; 
height: 100%; 
z-index: 999999; 
display: flex; 
align-items: center; 
justify-content: center;
```

## 📁 프로젝트 구조

```
climbing-store/
├── frontend/                 # Next.js 프론트엔드
│   ├── src/
│   │   ├── components/      # 재사용 가능한 컴포넌트
│   │   ├── pages/          # 페이지 컴포넌트
│   │   ├── styles/         # CSS 및 스타일
│   │   ├── lib/            # 유틸리티 함수
│   │   └── types/          # TypeScript 타입 정의
│   ├── public/             # 정적 파일
│   ├── package.json
│   └── Dockerfile
├── backend/                  # Express 백엔드
│   ├── src/
│   │   ├── controllers/    # API 컨트롤러
│   │   ├── models/         # 데이터베이스 모델
│   │   ├── routes/         # API 라우트
│   │   ├── middleware/     # 미들웨어
│   │   ├── services/       # 비즈니스 로직
│   │   └── utils/          # 유틸리티 함수
│   ├── uploads/            # 파일 업로드 저장소
│   ├── package.json
│   └── Dockerfile
├── database/
│   └── init.sql            # 초기 데이터베이스 스키마
├── nginx/
│   └── nginx.conf          # Nginx 설정
├── docker-compose.yml      # Docker Compose 설정
├── .env.example           # 환경 변수 예시
└── README.md
```

## 🌐 서비스 접속 주소

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **Database**: localhost:5432
- **Redis**: localhost:6379
- **Nginx**: http://localhost:80

## 📋 주요 기능

### 사용자 기능
- [x] 회원가입/로그인 (소셜 로그인 지원)
- [x] 제품 카탈로그 (검색, 필터링, 정렬)
- [x] 장바구니 및 위시리스트
- [x] 주문 및 결제 (다양한 결제 수단)
- [x] 주문 추적 및 배송 상태 확인
- [x] 제품 리뷰 및 평점
- [x] 마이페이지 (주문내역, 개인정보 관리)

### 관리자 기능
- [x] 제품 관리 (등록, 수정, 삭제)
- [x] 주문 관리 및 배송 처리
- [x] 재고 관리
- [x] 사용자 관리
- [x] 통계 및 리포트

### 클라이밍 전용 기능
- [x] 안전 인증 정보 표시 (CE, UIAA, EN)
- [x] 제품별 상세 스펙 및 사용법 가이드
- [x] 클라이밍 커뮤니티 기능
- [x] 전문 상담 서비스

## 🗃️ 데이터베이스 구조

주요 테이블:
- `users` - 사용자 정보
- `products` - 제품 정보
- `categories` - 제품 카테고리
- `orders` - 주문 정보
- `order_items` - 주문 상품 상세
- `reviews` - 제품 리뷰
- `cart_items` - 장바구니
- `wishlists` - 위시리스트

자세한 스키마는 `database/init.sql` 파일을 참조하세요.

## 🔐 보안 설정

### 환경 변수 보안
- 민감한 정보는 반드시 `.env` 파일에서 관리
- `.env.example`을 참조하여 필요한 변수들 설정

### 주요 보안 기능
- JWT 토큰 기반 인증
- 비밀번호 해싱 (bcrypt)
- CORS 설정
- Rate Limiting
- SQL Injection 방지
- XSS 공격 방지

## 🚀 배포 가이드

### 1. 프로덕션 환경 변수 설정
```bash
# .env 파일에서 프로덕션 값으로 변경
NODE_ENV=production
```

### 2. SSL 인증서 설정
```bash
# nginx/ssl/ 디렉토리에 인증서 파일 배치
mkdir -p nginx/ssl
# cert.pem, key.pem 파일 배치
```

### 3. 프로덕션 빌드 및 실행
```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## 🧪 테스트

```bash
# 프론트엔드 테스트
cd frontend && npm test

# 백엔드 테스트
cd backend && npm test

# E2E 테스트
npm run test:e2e
```

## 📊 모니터링

### 로그 확인
```bash
# 전체 서비스 로그
docker-compose logs -f

# 특정 서비스 로그
docker-compose logs -f backend
```

### 헬스 체크
- Backend: `GET /health`
- Frontend: 기본 페이지 로드 확인

## 🤝 기여 가이드

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 라이선스

MIT License

## 📞 지원

문의사항이 있으시면 [GitHub Issues](https://github.com/your-repo/climbing-store/issues)를 통해 연락주세요.

---

**⚠️ 주의사항**
- 프로덕션 환경에서는 반드시 환경 변수를 안전하게 관리하세요
- 정기적인 백업을 수행하세요
- 보안 업데이트를 정기적으로 확인하세요