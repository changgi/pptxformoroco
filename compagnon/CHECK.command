#!/bin/bash
cd "$(dirname "$0")"

if ! command -v node &> /dev/null; then
    echo ""
    echo "  [ERROR] Node.js is not installed."
    echo "          Please install LTS from https://nodejs.org"
    echo ""
    read -p "Press Enter to exit..."
    exit 1
fi

node check.js
echo ""
read -p "Press Enter to exit..."
