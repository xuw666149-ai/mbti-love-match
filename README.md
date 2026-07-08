# MBTI Love Match

娱乐型 MBTI 恋爱匹配测试网站。它不是判断用户属于哪种 MBTI，而是让用户选择一个目标人格，并通过 12 道恋爱情境题分析：

- 沟通方式
- 情绪需求
- 生活节奏
- 价值观
- 冲突处理方式

最终输出用户与目标 MBTI 的恋爱匹配程度、雷达图、关系类型、优势、挑战和相处建议。

## 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- Recharts
- Lucide React
- Node.js
- Express
- JSON 数据驱动

## 本地运行

```bash
cd mbti-love-match
npm install
npm run dev
```

默认访问：

- 前端：http://localhost:5173
- API：http://localhost:4174

## 项目结构

```text
src/
 ├── components/
 │    ├── MBTICard.tsx
 │    ├── QuestionCard.tsx
 │    ├── ProgressBar.tsx
 │    ├── ScoreRadar.tsx
 │    ├── ResultCard.tsx
 ├── pages/
 │    ├── Home.tsx
 │    ├── TypeSelect.tsx
 │    ├── Test.tsx
 │    ├── Result.tsx
 ├── data/
 │    ├── personalities.json
 │    ├── questions.json
 ├── utils/
 │    ├── scoring.ts
 │    ├── analysis.ts
 ├── App.tsx
 ├── main.tsx
```

## 数据说明

- `personalities.json` 包含 16 种 MBTI 的恋爱需求、冲突触发点和关键词。
- `questions.json` 包含 192 道题，即 16 种人格 × 12 道独立恋爱情境题。
- 每道题都有 `dimension` 和选项分数，支持后续替换为后台 CMS 或数据库。

## 评分规则

五个展示维度：

- Emotion
- Communication
- Lifestyle
- Values
- Conflict

总分权重：

- Emotion：30%
- Communication：25%
- Lifestyle：25%
- Values：20%

Conflict 作为关系风险维度进入雷达图和分析，但不进入总分权重。

等级：

- 90-100：灵魂契合型
- 70-89：高度适配型
- 50-69：磨合成长型
- 0-49：挑战关系

## 用户体验

- 首页淡入动画和按钮 hover 动效
- 16 MBTI 卡片选择
- 每个类型独立 12 题流程
- Framer Motion 题目切换动画
- LocalStorage 保存答题进度，刷新不丢失
- 结果页 Loading 状态
- Recharts 雷达图
- html2canvas 下载分享卡片

## 项目截图说明

建议截图路径：

1. 首页：展示产品标题、柔和渐变背景和开始测试按钮。
2. MBTI 选择页：展示 16 种人格卡片。
3. 测试页：展示题目卡片、进度条和选项。
4. 结果页：展示匹配指数、雷达图、关系类型、优势、挑战和建议。
5. 分享卡片：点击“下载分享卡片”生成 PNG。

## Vercel 部署教程

1. 将 `mbti-love-match` 推送到 GitHub。
2. 在 Vercel 新建 Project，选择该仓库。
3. Framework Preset 选择 `Vite`。
4. Build Command 使用：

```bash
npm run build
```

5. Output Directory 使用：

```bash
dist
```

6. 如果只部署前端，本项目已经通过本地 JSON 驱动运行，不依赖线上 API。
7. 如果需要部署 Express API，可将 API 迁移到 Vercel Serverless Functions，或单独部署到 Render、Railway、Fly.io。

## 后续扩展建议

- AI 生成恋爱报告：把分数、题目选择和目标人格传给大模型，生成更个性化的关系报告。
- 情侣双人测试：双方分别选择目标人格并答题，输出双向匹配矩阵。
- 账号系统：保存历史测试、收藏报告、生成长期关系档案。
- 数据库设计：将 personalities、questions、answers、reports 拆成表，支持后台编辑题库。
- 多语言版本：增加英文、日文等语言包。
- 分享增长：生成海报、小程序分享图、社交平台专属摘要。
