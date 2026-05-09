# 未成年人心理测评系统 - React Native 应用

## 项目简介

这是一款基于国家教育行业标准的未成年人心理测评平台移动端应用，为幼儿园至高中阶段学生提供科学、专业的心理健康筛查服务。

## 功能特性

### 核心功能
- ✅ 用户注册与登录（支持学生/家长/教师）
- ✅ 实名认证（身份证 + 人脸验证）
- ✅ 心理测评（分年龄段适配量表）
- ✅ 测评报告查看（需人脸认证）
- ✅ 会员体系（免费/月度/年度）
- ✅ 支付系统（微信/支付宝/Apple Pay）
- ✅ 个人中心

### 技术特点
- 📱 跨平台支持（iOS / Android）
- 🎨 年龄适配 UI 设计
- 🔒 数据安全加密
- 📊 Mock 数据演示

## 技术栈

- **框架**: React Native + Expo
- **导航**: React Navigation
- **状态管理**: React Context + useReducer
- **UI 组件**: React Native Paper
- **打包工具**: EAS Build

## 快速开始

### 环境要求
- Node.js >= 16
- npm 或 yarn
- Expo CLI

### 安装依赖

```bash
npm install
```

### 开发运行

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## iOS 打包指南

### 方法一：使用 EAS Build（推荐）

1. **安装 EAS CLI**
```bash
npm install -g eas-cli
```

2. **登录 Expo 账户**
```bash
eas login
```

3. **配置 EAS**
```bash
eas build:configure
```

4. **构建 iOS 应用**
```bash
# 构建 .ipa 文件（需要 Apple Developer 账号）
eas build --platform ios --profile production

# 或构建模拟器版本用于测试
eas build --platform ios --profile preview
```

5. **下载安装包**
构建完成后，EAS 会提供下载链接，或在 Expo Dashboard 中查看构建状态。

### 方法二：本地构建（需要 macOS）

1. **预构建原生项目**
```bash
npx expo prebuild --platform ios
```

2. **使用 Xcode 打开**
```bash
open ios/PsychologicalAssessment.xcworkspace
```

3. **在 Xcode 中**
   - 选择你的开发团队（需要 Apple Developer 账号）
   - 连接 iPhone 设备或选择模拟器
   - 点击 Run 按钮构建并运行

4. **归档导出 .ipa**
   - Product → Archive
   - Distribute App → Ad Hoc / App Store

## 项目结构

```
psychological-assessment/
├── src/
│   ├── screens/          # 页面组件
│   │   ├── HomeScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── AuthScreen.tsx
│   │   ├── AssessmentListScreen.tsx
│   │   ├── AssessmentScreen.tsx
│   │   ├── PaymentScreen.tsx
│   │   ├── ReportScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── MemberScreen.tsx
│   ├── navigation/       # 导航配置
│   │   └── AppNavigator.tsx
│   ├── context/          # 状态管理
│   │   └── AppContext.tsx
│   └── data/             # Mock 数据
│       └── mockData.ts
├── assets/               # 静态资源
├── App.tsx               # 应用入口
├── app.json              # Expo 配置
└── package.json          # 依赖配置
```

## 注意事项

### Apple Developer 账号
- 要生成可在真实 iPhone 上安装的 .ipa 文件，需要 Apple Developer 账号（$99/年）
- 如果没有开发者账号，可以使用 Expo Go 应用在模拟器或真机上测试

### 人脸认证
- 当前版本使用模拟人脸验证流程
- 生产环境需要集成真实的人脸识别 SDK（如腾讯云、阿里云）

### 支付功能
- 当前版本使用模拟支付流程
- 生产环境需要集成真实的支付 SDK

## 免责声明

本应用为 MVP 原型版本，仅供演示和学习使用。生产环境部署前需要：
1. 完善后端服务和数据库
2. 集成真实的身份认证和人脸识别服务
3. 完成支付系统集成
4. 通过安全审计和合规检查
5. 获取必要的运营资质

## 许可证

MIT License
