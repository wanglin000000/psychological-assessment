#!/bin/bash

# iOS 打包辅助脚本
# 此脚本提供多种打包选项

echo "======================================"
echo "  未成年人心理测评系统 - iOS 打包工具"
echo "======================================"
echo ""

# 检查依赖
echo "📦 检查依赖..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm 未安装"
    exit 1
fi

echo "✅ Node.js 版本: $(node --version)"
echo "✅ npm 版本: $(npm --version)"
echo ""

# 显示菜单
echo "请选择打包方式："
echo ""
echo "1️⃣  快速测试 - 使用 Expo Go（无需开发者账号）"
echo "2️⃣  EAS Build - 生成 .ipa 文件（需要 Apple Developer 账号）"
echo "3️⃣  本地构建 - 使用 Xcode（需要 macOS + 开发者账号）"
echo "4️⃣  查看文档 - 打开详细打包指南"
echo ""

read -p "请输入选项 (1-4): " choice

case $choice in
    1)
        echo ""
        echo "======================================"
        echo "  启动 Expo 开发服务器"
        echo "======================================"
        echo ""
        echo "📱 请在 iPhone 上安装 Expo Go 应用"
        echo "   App Store 搜索: Expo Go"
        echo ""
        echo "🔗 启动后将显示二维码，用手机扫描即可运行"
        echo ""
        echo "按 Ctrl+C 停止服务器"
        echo ""
        
        # 检查是否安装了 expo
        if ! npm list expo &> /dev/null; then
            echo "⚠️  正在安装 expo..."
            npm install expo
        fi
        
        npm start
        ;;
    
    2)
        echo ""
        echo "======================================"
        echo "  EAS Build 配置"
        echo "======================================"
        echo ""
        
        # 检查 eas-cli
        if ! command -v eas &> /dev/null; then
            echo "📦 安装 EAS CLI..."
            npm install -g eas-cli
        fi
        
        echo "🔐 登录 Expo 账户..."
        eas login
        
        echo ""
        echo "⚙️  配置项目..."
        eas build:configure
        
        echo ""
        echo "🏗️  开始构建 iOS 应用..."
        echo "   这可能需要 10-20 分钟"
        echo ""
        
        eas build --platform ios --profile preview
        
        echo ""
        echo "✅ 构建完成！"
        echo "   请在 Expo Dashboard 查看下载链接："
        echo "   https://expo.dev"
        ;;
    
    3)
        echo ""
        echo "======================================"
        echo "  本地 Xcode 构建"
        echo "======================================"
        echo ""
        
        # 检查是否在 macOS 上
        if [[ "$OSTYPE" != "darwin"* ]]; then
            echo "❌ 此选项仅支持 macOS 系统"
            exit 1
        fi
        
        echo "🔨 预构建原生项目..."
        npx expo prebuild --platform ios --clean
        
        echo ""
        echo "📦 安装 CocoaPods 依赖..."
        cd ios
        pod install
        cd ..
        
        echo ""
        echo "🎯 用 Xcode 打开项目..."
        echo ""
        echo "接下来的步骤："
        echo "1. 在 Xcode 中配置签名（Signing & Capabilities）"
        echo "2. 选择目标设备"
        echo "3. 点击 Run 按钮构建并运行"
        echo "4. 或 Product → Archive 导出 .ipa 文件"
        echo ""
        
        open ios/PsychologicalAssessment.xcworkspace
        ;;
    
    4)
        echo ""
        echo "📖 打开打包指南文档..."
        
        # 根据操作系统打开文档
        if [[ "$OSTYPE" == "darwin"* ]]; then
            open IOS_BUILD_GUIDE.md
        elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
            xdg-open IOS_BUILD_GUIDE.md
        else
            echo "请手动打开文件: IOS_BUILD_GUIDE.md"
        fi
        ;;
    
    *)
        echo "❌ 无效选项"
        exit 1
        ;;
esac

echo ""
echo "======================================"
echo "  感谢使用！"
echo "======================================"
