#!/bin/bash

# Resonance Quick Start Script

echo "🌟 Starting Resonance in Demo Mode..."
echo ""

# Check if in correct directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the frontend directory"
    exit 1
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Start dev server with demo mode
echo "🚀 Launching demo at http://localhost:5173?demo=true"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Open browser with demo mode
if command -v xdg-open > /dev/null; then
    sleep 3 && xdg-open "http://localhost:5173?demo=true" &
elif command -v open > /dev/null; then
    sleep 3 && open "http://localhost:5173?demo=true" &
fi

npm run dev
