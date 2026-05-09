# iOS 安装包生成指南

## 重要说明

由于生成可在 iPhone 上安装的 `.ipa` 文件需要：
1. **Apple Developer 账号**（$99/年）
2. **iOS 证书和配置文件**
3. **真实的设备或 TestFlight 测试**

本指南提供三种方案供您选择：

---

## 方案一：使用 Expo Go 快速测试（无需开发者账号）⭐推荐

这是最快的方式，适合原型演示和测试。

### 步骤：

1. **在 iPhone 上安装 Expo Go**
   - 打开 App Store
   - 搜索 "Expo Go"
   - 下载安装

2. **启动开发服务器**
   ```bash
   npm start
   ```

3. **扫描二维码**
   - 终端会显示一个二维码
   - 用 iPhone 相机扫描
   - 应用会在 Expo Go 中打开

### 优点：
- ✅ 无需 Apple Developer 账号
- ✅ 5分钟内即可运行
- ✅ 支持热重载，修改代码即时生效

### 缺点：
- ❌ 不是独立的 .ipa 文件
- ❌ 需要保持 Expo Go 应用运行

---

## 方案二：使用 EAS Build 生成 .ipa（需要开发者账号）

### 前置要求：
- Apple Developer 账号（$99/年）
- 已注册的应用 Bundle ID

### 步骤：

#### 1. 安装 EAS CLI
```bash
npm install -g eas-cli
```

#### 2. 登录 Expo
```bash
eas login
```

#### 3. 配置项目
```bash
eas build:configure
```

这会创建 `eas.json` 配置文件。

#### 4. 编辑 eas.json
```json
{
  "cli": {
    "version": ">= 5.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "ios": {
        "simulator": false
      }
    },
    "production": {
      "autoIncrement": true
    }
  },
  "submit": {
    "production": {}
  }
}
```

#### 5. 构建应用
```bash
# 构建用于内部测试的版本
eas build --platform ios --profile preview

# 或构建生产版本
eas build --platform ios --profile production
```

#### 6. 下载 .ipa 文件
构建完成后（约10-20分钟）：
- EAS 会提供下载链接
- 或在 [Expo Dashboard](https://expo.dev) 查看构建状态

#### 7. 安装到 iPhone

**方法 A：使用 TestFlight（推荐）**
```bash
eas submit --platform ios
```
提交后会出现在 TestFlight 应用中。

**方法 B：使用 Apple Configurator**
1. 连接 iPhone 到 Mac
2. 打开 Apple Configurator 2
3. 拖入 .ipa 文件

**方法 C：使用 Diawi 等第三方服务**
1. 上传 .ipa 到 https://diawi.com
2. 生成安装链接
3. 在 iPhone Safari 中打开链接安装

---

## 方案三：本地 Xcode 构建（需要 macOS）

### 步骤：

#### 1. 预构建原生项目
```bash
npx expo prebuild --platform ios --clean
```

#### 2. 安装 CocoaPods 依赖
```bash
cd ios
pod install
cd ..
```

#### 3. 用 Xcode 打开项目
```bash
open ios/PsychologicalAssessment.xcworkspace
```

#### 4. 配置签名
在 Xcode 中：
1. 选择项目根节点
2. 选择 "PsychologicalAssessment" target
3. 进入 "Signing & Capabilities"
4. 选择你的 Team（需要 Apple Developer 账号）
5. Xcode 会自动管理证书和配置文件

#### 5. 构建并运行
- 选择目标设备（模拟器或真机）
- 点击 Run 按钮（▶️）

#### 6. 导出 .ipa 文件
1. Product → Archive
2. 等待归档完成
3. 在 Organizer 窗口中选择 "Distribute App"
4. 选择分发方式：
   - **Ad Hoc**：用于内部测试
   - **App Store**：用于上架
5. 跟随向导完成导出

---

## 常见问题

### Q1: 没有 Apple Developer 账号怎么办？
**A**: 使用方案一（Expo Go），这是最快的测试方式。

### Q2: 构建失败怎么办？
**A**: 检查以下几点：
- 确保所有依赖已正确安装：`npm install`
- 清除缓存：`npx expo start -c`
- 检查 Xcode 版本（需要最新版）

### Q3: 如何在多台设备上测试？
**A**: 
- 使用 TestFlight 最多支持 10,000 名测试者
- 或使用 Ad Hoc 分发（最多 100 台设备）

### Q4: 应用大小是多少？
**A**: 预计 20-50 MB（取决于包含的资源）

---

## 下一步建议

1. **立即测试**：使用方案一，5分钟内即可在手机上看到效果
2. **准备发布**：注册 Apple Developer 账号
3. **正式打包**：使用方案二或三生成 .ipa
4. **上架 App Store**：遵循 Apple 审核指南

---

## 技术支持

如有问题，请查阅：
- [Expo 文档](https://docs.expo.dev)
- [React Native 文档](https://reactnative.dev)
- [Apple Developer 文档](https://developer.apple.com)
