# 클라이밍 스토어 개발 환경 관리를 위한 Makefile

.PHONY: help setup start stop restart build clean logs test

# 기본 도움말
help:
	@echo "클라이밍 스토어 개발 환경 관리"
	@echo ""
	@echo "사용 가능한 명령어:"
	@echo "  setup     - 초기 환경 설정"
	@echo "  start     - 개발 서버 시작"
	@echo "  stop      - 모든 서비스 중지"
	@echo "  restart   - 서비스 재시작"
	@echo "  build     - 이미지 빌드"
	@echo "  clean     - 모든 컨테이너/이미지/볼륨 삭제"
	@echo "  logs      - 로그 확인"
	@echo "  test      - 테스트 실행"
	@echo "  db-reset  - 데이터베이스 초기화"

# 초기 환경 설정
setup:
	@echo "초기 환경 설정 중..."
	@if [ ! -f .env ]; then \
		cp .env.example .env; \
		echo ".env 파일이 생성되었습니다. 필요한 값들을 수정해주세요."; \
	fi
	@mkdir -p backend/uploads
	@mkdir -p nginx/ssl
	@echo "환경 설정 완료!"

# 개발 서버 시작
start:
	@echo "개발 서버 시작 중..."
	docker-compose up -d
	@echo "서비스가 시작되었습니다:"
	@echo "  Frontend: http://localhost:3000"
	@echo "  Backend:  http://localhost:8000"
	@echo "  Nginx:    http://localhost:80"

# 모든 서비스 중지
stop:
	@echo "모든 서비스 중지 중..."
	docker-compose down

# 서비스 재시작
restart: stop start

# 이미지 빌드
build:
	@echo "이미지 빌드 중..."
	docker-compose build

# 강제 리빌드
rebuild:
	@echo "강제 리빌드 중..."
	docker-compose build --no-cache

# 완전 정리 (주의: 모든 데이터 삭제됨)
clean:
	@echo "모든 컨테이너, 이미지, 볼륨 삭제 중..."
	@read -p "정말로 모든 데이터를 삭제하시겠습니까? [y/N] " confirm && [ "$$confirm" = "y" ]
	docker-compose down -v
	docker system prune -af
	@echo "정리 완료!"

# 로그 확인
logs:
	docker-compose logs -f

# 특정 서비스 로그 확인
logs-frontend:
	docker-compose logs -f frontend

logs-backend:
	docker-compose logs -f backend

logs-postgres:
	docker-compose logs -f postgres

# 데이터베이스 초기화
db-reset:
	@echo "데이터베이스 초기화 중..."
	@read -p "정말로 데이터베이스를 초기화하시겠습니까? [y/N] " confirm && [ "$$confirm" = "y" ]
	docker-compose down postgres
	docker volume rm climbing-store_postgres_data || true
	docker-compose up -d postgres
	@echo "데이터베이스 초기화 완료!"

# 테스트 실행
test:
	@echo "테스트 실행 중..."
	docker-compose exec backend npm test
	docker-compose exec frontend npm test

# 프로덕션 빌드
prod-build:
	@echo "프로덕션 빌드 중..."
	docker-compose -f docker-compose.yml -f docker-compose.prod.yml build

# 프로덕션 시작
prod-start:
	@echo "프로덕션 환경 시작 중..."
	docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d

# 백업 생성
backup:
	@echo "데이터베이스 백업 생성 중..."
	@mkdir -p backups
	docker-compose exec postgres pg_dump -U climbing_user climbing_store > backups/backup_$(shell date +%Y%m%d_%H%M%S).sql
	@echo "백업 완료: backups/backup_$(shell date +%Y%m%d_%H%M%S).sql"

# 컨테이너 상태 확인
status:
	@echo "컨테이너 상태:"
	docker-compose ps

# 리소스 사용량 확인
stats:
	docker stats

# 개발 환경 진입
shell-backend:
	docker-compose exec backend sh

shell-frontend:
	docker-compose exec frontend sh

shell-postgres:
	docker-compose exec postgres psql -U climbing_user -d climbing_store

# 의존성 설치
install-frontend:
	docker-compose exec frontend npm install

install-backend:
	docker-compose exec backend npm install

# 코드 포맷팅
format:
	docker-compose exec frontend npm run format || true
	docker-compose exec backend npm run format || true

# 코드 린팅
lint:
	docker-compose exec frontend npm run lint || true
	docker-compose exec backend npm run lint || true