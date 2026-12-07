#!/bin/bash
cd "$(dirname "$0")"

echo ""
echo "  ============================================================"
echo "           Loi 69-99 Compagnon - 서버 시작 중..."
echo "  ============================================================"
echo ""

# Node.js 설치 확인
if ! command -v node &> /dev/null; then
    echo "  [ERROR] Node.js가 설치돼 있지 않습니다."
    echo "          https://nodejs.org 에서 LTS 버전을 설치하세요."
    echo ""
    read -p "Enter 키를 눌러 종료..."
    exit 1
fi

# .env 파일 확인
if [ ! -f .env ]; then
    echo "  [ERROR] .env 파일이 없습니다."
    echo "          .env.example을 복사해서 .env로 만들고 API 키를 입력하세요."
    echo ""
    read -p "Enter 키를 눌러 종료..."
    exit 1
fi

echo "  3초 후 브라우저가 자동으로 열립니다..."
echo ""

# 3초 후 브라우저 자동 실행
(sleep 3 && open http://localhost:3939) &

# 서버 실행
node server.js
