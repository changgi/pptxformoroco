#!/bin/bash
cd "$(dirname "$0")"

if ! command -v node &> /dev/null; then
    echo ""
    echo "  [ERROR] Node.js가 설치돼 있지 않습니다."
    echo "          https://nodejs.org 에서 LTS 버전을 설치하세요."
    echo ""
    read -p "Enter 키를 눌러 종료..."
    exit 1
fi

node 점검.js
echo ""
read -p "Enter 키를 눌러 종료..."
