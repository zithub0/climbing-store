#!/usr/bin/env python3
"""
ClimbStore 간단 실행 스크립트
http://localhost:3000 에서 클라이밍 스토어를 실행합니다.
"""
import http.server
import socketserver
import subprocess
import threading
import time
import os
import sys
from pathlib import Path

# 백엔드 서버 실행 함수
def run_backend():
    print("🔧 백엔드 서버 시작 중...")
    os.chdir("/home/jwl/climbing-store/backend")
    subprocess.run(["npm", "run", "dev"], check=False)

# HTML 서버 실행 함수
def run_frontend():
    print("🌐 프론트엔드 서버 시작 중...")
    os.chdir("/home/jwl/climbing-store/frontend")
    
    class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
        def do_GET(self):
            if self.path == '/':
                self.path = '/test.html'
            return super().do_GET()
    
    with socketserver.TCPServer(("", 3000), MyHTTPRequestHandler) as httpd:
        print("✅ 프론트엔드 서버가 http://localhost:3000 에서 실행 중")
        httpd.serve_forever()

if __name__ == "__main__":
    print("🧗‍♀️ ClimbStore 시작!")
    print("=" * 50)
    
    # 백엔드를 백그라운드에서 실행
    backend_thread = threading.Thread(target=run_backend, daemon=True)
    backend_thread.start()
    
    # 백엔드 시작 대기
    time.sleep(3)
    
    try:
        # 프론트엔드 실행 (메인 스레드)
        run_frontend()
    except KeyboardInterrupt:
        print("\n🛑 서버 중지됨")
        sys.exit(0)