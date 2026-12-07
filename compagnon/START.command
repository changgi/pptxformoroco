#!/bin/bash
cd "$(dirname "$0")"

echo ""
echo "  ============================================================"
echo "           Loi 69-99 Compagnon - Starting server..."
echo "  ============================================================"
echo ""

if ! command -v node &> /dev/null; then
    echo "  [ERROR] Node.js is not installed."
    echo "          Please install LTS from https://nodejs.org"
    echo ""
    read -p "Press Enter to exit..."
    exit 1
fi

if [ ! -f .env ]; then
    echo "  [ERROR] .env file not found."
    echo "          Copy .env.example to .env and add your API key."
    echo ""
    read -p "Press Enter to exit..."
    exit 1
fi

echo "  Browser will open automatically in 3 seconds..."
echo ""

(sleep 3 && open http://localhost:3939) &

node server.js
