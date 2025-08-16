#!/bin/bash

# 클라이밍 스토어 로컬 개발 환경 시작 스크립트

echo "🧗‍♀️ ClimbStore 로컬 개발 환경 시작"
echo "======================================"

# Node.js 버전 확인
echo "Node.js 버전 확인 중..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js가 설치되지 않았습니다."
    echo "Node.js 18 이상을 설치해주세요: https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js 18 이상이 필요합니다. 현재 버전: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) 확인됨"

# npm 설치 확인
if ! command -v npm &> /dev/null; then
    echo "❌ npm이 설치되지 않았습니다."
    exit 1
fi

echo "✅ npm $(npm -v) 확인됨"

# 환경 변수 파일 확인
if [ ! -f .env ]; then
    echo "📄 .env 파일 생성 중..."
    cp .env.example .env
    echo "✅ .env 파일이 생성되었습니다. 필요한 값들을 수정해주세요."
fi

# 필요한 디렉토리 생성
echo "📁 필요한 디렉토리 생성 중..."
mkdir -p backend/uploads
mkdir -p backend/logs
mkdir -p nginx/ssl

# 백엔드 의존성 설치
echo "📦 백엔드 의존성 설치 중..."
cd backend
if [ ! -d node_modules ]; then
    npm install
    echo "✅ 백엔드 의존성 설치 완료"
else
    echo "✅ 백엔드 의존성이 이미 설치되어 있습니다"
fi

# 백엔드 빌드
echo "🔨 백엔드 빌드 중..."
npm run build

# 백엔드 서버 시작 (백그라운드)
echo "🚀 백엔드 서버 시작 중..."
npm run dev &
BACKEND_PID=$!
echo "✅ 백엔드 서버가 포트 8000에서 실행 중 (PID: $BACKEND_PID)"

cd ..

# 프론트엔드 의존성 설치
echo "📦 프론트엔드 의존성 설치 중..."
cd frontend
if [ ! -d node_modules ]; then
    npm install
    echo "✅ 프론트엔드 의존성 설치 완료"
else
    echo "✅ 프론트엔드 의존성이 이미 설치되어 있습니다"
fi

# 잠시 대기 (백엔드 서버 시작 시간)
echo "⏳ 백엔드 서버 시작 대기 중..."
sleep 5

# 프론트엔드 서버 시작
echo "🚀 프론트엔드 서버 시작 중..."
npm run dev &
FRONTEND_PID=$!

cd ..

# 서버 상태 확인
echo ""
echo "🎉 모든 서비스가 시작되었습니다!"
echo "======================================"
echo "🌐 프론트엔드: http://localhost:3000"
echo "🔧 백엔드 API: http://localhost:8000"
echo "🏥 헬스 체크: http://localhost:8000/api/health"
echo ""
echo "서비스를 중지하려면 Ctrl+C를 누르세요."
echo ""

# PID 파일에 저장
echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

# 사용자가 Ctrl+C를 누를 때까지 대기
trap 'echo ""; echo "🛑 서비스 중지 중..."; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; rm -f .backend.pid .frontend.pid; echo "✅ 모든 서비스가 중지되었습니다."; exit 0' INT

# 무한 대기
while true; do
    sleep 1
done