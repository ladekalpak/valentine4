#!/bin/bash
# Quick installation and setup script for Valentine Week Site

echo "🎉 Valentine Week Site - Setup Script"
echo "======================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Create empty couples_data.json if it doesn't exist
if [ ! -f "couples_data.json" ]; then
    echo "📝 Creating couples_data.json..."
    echo "[]" > couples_data.json
fi

echo "✅ Setup complete!"
echo ""
echo "📖 Documentation:"
echo "  • QUICK_START.md - Read this first!"
echo "  • SETUP_COMPLETE.md - What was changed"
echo "  • HOSTING_GUIDE.md - How to deploy"
echo ""
echo "🚀 To run your site:"
echo ""
echo "Terminal 1 (Backend):"
echo "  npm run server"
echo ""
echo "Terminal 2 (Frontend):"  
echo "  npm run dev"
echo ""
echo "Then visit: http://localhost:3000 💕"
