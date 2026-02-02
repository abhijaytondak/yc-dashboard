#!/bin/bash

# VectorShift Dashboard - Local Setup Helper
# This script helps you understand what files you need

echo "================================================"
echo "🚀 VectorShift Dashboard - Local Setup"
echo "================================================"
echo ""
echo "You're currently in Figma Make's environment."
echo "To run locally, you need to:"
echo ""
echo "1️⃣  Download these files from Figma Make:"
echo "   ✅ All files in root directory"
echo "   ✅ /components folder (all .tsx files)"
echo "   ✅ /styles folder (globals.css)"
echo "   ✅ /utils folder (supabase)"
echo "   ✅ /imports folder (assets)"
echo ""
echo "2️⃣  On YOUR LOCAL COMPUTER, create a new folder:"
echo "   mkdir vectorshift-dashboard"
echo "   cd vectorshift-dashboard"
echo ""
echo "3️⃣  Place all downloaded files in that folder"
echo ""
echo "4️⃣  Install dependencies:"
echo "   npm install"
echo ""
echo "5️⃣  Run the dev server:"
echo "   npm run dev"
echo ""
echo "6️⃣  Open browser:"
echo "   http://localhost:3000"
echo ""
echo "================================================"
echo "📦 Files you need to download:"
echo "================================================"
echo ""

# List all important files
echo "ROOT FILES:"
find . -maxdepth 1 -type f -name "*.tsx" -o -name "*.ts" -o -name "*.json" -o -name "*.html" -o -name "*.css" -o -name "*.md" 2>/dev/null | grep -v node_modules

echo ""
echo "COMPONENT FILES:"
find ./components -type f -name "*.tsx" 2>/dev/null | grep -v node_modules

echo ""
echo "STYLE FILES:"
find ./styles -type f 2>/dev/null | grep -v node_modules

echo ""
echo "UTILITY FILES:"
find ./utils -type f 2>/dev/null | grep -v node_modules

echo ""
echo "================================================"
echo "🔗 Your Backend is Already Live!"
echo "================================================"
echo ""
echo "Backend API: https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057"
echo ""
echo "So you only need to download and run the FRONTEND locally!"
echo ""
echo "================================================"
