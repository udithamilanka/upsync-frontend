#!/bin/bash

# Upsync Frontend Start Script

echo "🚀 Starting Upsync Frontend..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "⚠️  No .env.local found, creating from .env.example..."
    cp .env.example .env.local
    echo "✅ Created .env.local"
    echo ""
fi

# Check if backend is running
echo "🔍 Checking if backend is running on http://localhost:8080..."
if curl -s http://localhost:8080/health > /dev/null 2>&1; then
    echo "✅ Backend is running"
else
    echo "⚠️  Backend doesn't seem to be running on port 8080"
    echo "   Make sure to start your backend first:"
    echo "   cd /mnt/b359b76a-f3e1-490f-98a0-166d0d40b1a0/Projects/upsync"
    echo "   go run cmd/api/main.go"
    echo ""
    echo "   Also ensure CORS is enabled (see QUICKSTART.md)"
    echo ""
fi

echo "🌐 Starting development server..."
echo "   Frontend will be available at: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
