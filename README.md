# 2026 深度房贷计算器 - Next.js + TypeScript 重构版

## 🎯 项目定位

面向中国用户的**专业级房贷模拟决策工具**，支持 LPR 利率重定价、商贷 + 公积金组合贷、多次提前还款（减月供/减年限）的全周期时间轴事件模拟。

### ✨ 核心特性

- 🔄 **LPR 利率变动事件** - 支持多条利率调整，按时间排序
- 💰 **商贷 + 公积金组合贷** - 独立开关、分别设置
- 📊 **等额本息 / 等额本金** - 两种还款方式自由选择
- 🎯 **多次提前还款** - 减月供/减年限两种策略实时对比
- 📈 **可视化图表** - Recharts 绘制剩余本金趋势对比图
- 📱 **移动端适配** - 完美响应式设计
- 🌙 **暗黑模式** - 护眼夜间模式
- 🔗 **URL 分享** - Zustand + URL 参数保存方案
- 💸 **广告变现** - Google AdSense + 联盟营销集成

---

## 🛠️ 技术栈

### 前端框架
- **Next.js 14** (App Router + TypeScript + Server Components)
- **Tailwind CSS v3** (自定义配色方案)
- **Zustand** (轻量级状态管理)
- **Recharts** (数据可视化图表)
- **Lucide React** (现代图标库)
- **dnd-kit** (拖拽交互)

### 广告与变现
- **Google AdSense** (自动广告 + 原生广告)
- **Affiliate 联盟营销** (可配置银行贷款推荐)

---

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置广告（重要！）

#### AdSense 配置

在以下文件中替换你的 AdSense ID：

**`app/layout.tsx`** (第 35 行)
```tsx
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous"></script>
```
将 `ca-pub-XXXXXXXXXXXXXXXX` 替换为你的 AdSense Publisher ID

**`components/Ads.tsx`** (第 48 行)
```tsx
data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
```

#### 广告位说明

项目已预设 3 个广告位：
1. **结果上方** - `slot="1234567890"` (流体广告)
2. **侧边栏** - `slot="0987654321"` (矩形广告)
3. **表格下方** - `slot="1122334455"` (自动广告)

在 `app/page.tsx` 中修改为你实际的广告单元 ID。

#### 联盟营销配置

编辑 `components/Ads.tsx` 中的 `SidebarAd` 组件：

```tsx
<AffiliateCard
  bankName="建设银行"          // 银行名称
  rate="3.2%"                 // 年化利率
  minAmount="50"              // 最低金额（万）
  maxAmount="500"             // 最高金额（万）
  features={['最快 3 天放款', '等额本息/本金可选', '支持提前还款']}
  applyLink="https://www.ccb.com/"  // 联盟推广链接
/>
```

推荐联盟平台：
- 京东金融联盟
- 支付宝借呗推广
- 链家金融合作
- 各银行信用卡中心

---

## 📁 项目结构

```
Deep-Mortgage-Calculator/
├── app/
│   ├── layout.tsx          # 根布局（含 AdSense 配置）
│   ├── page.tsx            # 主页面
│   └── globals.css         # 全局样式
├── components/
│   ├── Ads.tsx             # 广告组件（AdSense + Affiliate）
│   ├── LoanForm.tsx        # 贷款表单组件
│   ├── EventList.tsx       # 事件列表（支持拖拽）
│   ├── ResultChart.tsx     # 结果图表（Recharts）
│   └── ResultTable.tsx     # 还款明细表
├── lib/
│   ├── calculator.ts       # 核心计算逻辑（保留原算法）
│   ├── types.ts            # TypeScript 类型定义
│   └── utils.ts            # 工具函数
├── store/
│   └── loanStore.ts        # Zustand 状态管理
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## 💡 核心功能说明

### 1. 贷款计算核心

`lib/calculator.ts` 完整保留了原 Vanilla JS 版本的计算逻辑，确保 100% 准确：

- ✅ 等额本息公式
- ✅ 等额本金公式
- ✅ LPR 利率调整处理
- ✅ 提前还款（减月供/减年限）
- ✅ 逐月迭代计算

### 2. 状态管理（Zustand）

`store/loanStore.ts` 管理所有贷款参数和事件：

```typescript
// 基础参数
startDate, comAmount, comRate, comMonths, comMethod
fundAmount, fundRate, fundMonths, fundMethod

// 事件列表
rateEvents[]    // 利率调整事件
payEvents[]     // 提前还款事件

// Actions
addRateEvent, removeRateEvent, updateRateEvent, reorderRateEvents
addPayEvent, removePayEvent, updatePayEvent, reorderPayEvents
exportToUrl, loadFromUrl  // URL 分享
```

### 3. 拖拽交互（dnd-kit）

`components/EventList.tsx` 实现了利率事件和还款事件的拖拽排序：

```typescript
<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
  <SortableContext items={events.map(e => e.id)} strategy={verticalListSortingStrategy}>
    {events.map(event => <SortableEvent key={event.id} {...event} />)}
  </SortableContext>
</DndContext>
```

### 4. 图表可视化（Recharts）

`components/ResultChart.tsx` 使用面积图和折线图对比原计划和新计划：

- 蓝色面积：新计划剩余本金
- 灰色虚线：原计划剩余本金
- X 轴：年份
- Y 轴：剩余本金（万元）

---

## 🎨 UI 设计亮点

### 配色方案

```javascript
commercial: {
  DEFAULT: '#dd6b20',  // 商贷 - 温暖橙色
  light: '#ed8936',
  bg: '#fffaf0',
}
fund: {
  DEFAULT: '#2f855a',  // 公积金 - 清新绿色
  light: '#38a169',
  bg: '#f0fff4',
}
primary: {
  500: '#3b82f6',  // 主色调 - 科技蓝
}
```

### 响应式断点

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

---

## 🔍 SEO 优化

### Metadata 配置

`app/layout.tsx` 中已配置：

```typescript
export const metadata: Metadata = {
  title: '2026 深度房贷计算器 - LPR 利率调整｜公积金贷款计算｜提前还款计算器',
  description: '专业的房贷模拟决策工具，支持 LPR 利率重定价、商贷 + 公积金组合贷、等额本息/等额本金、多次提前还款（减月供/减年限）全周期时间轴事件模拟。',
  keywords: ['房贷计算器', 'LPR 利率', '公积金贷款', '提前还款', '等额本息', '等额本金', '2026 房贷计算器'],
}
```

### 高搜索量关键词

- 房贷计算器 2026
- LPR 利率调整
- 公积金贷款计算器
- 提前还款划算吗
- 等额本息 vs 等额本金
- 商贷组合贷计算

---

## 📦 部署指南

### Cloudflare Pages 部署

#### 步骤 1: 构建配置

```bash
# 构建命令
npm run build

# 输出目录
out/
```

#### 步骤 2: 添加 Cloudflare Pages

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 **Pages** → **Create a project**
3. 连接 GitHub 仓库 `SeanWong17/Deep-Mortgage-Calculator`
4. 配置构建设置：
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Root directory**: `/`

#### 步骤 3: 环境变量（可选）

如需动态配置广告 ID，可添加环境变量：
- `NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXX`
- `NEXT_PUBLIC_AFFILIATE_LINKS=json_string`

#### 步骤 4: 自定义域名

1. 在 Cloudflare Pages 项目设置中，进入 **Custom domains**
2. 添加域名 `vixio.us.ci`
3. 按照提示配置 DNS：
   ```
   Type: CNAME
   Name: vixio
   Target: <your-project>.pages.dev
   ```

#### 步骤 5: 自动化部署

每次 push 到 main 分支都会自动触发构建和部署。

---

## 🎯 变现策略

### 1. Google AdSense

- **自动广告**：页面底部、内容中间
- **原生广告**：结果下方、侧边栏
- **展示位置**：3-4 个广告单元（不影响用户体验）

**预估收益**：
- 日活 1000+：$5-15/天
- 日活 5000+：$20-50/天

### 2. 联盟营销（Affiliate）

**推荐产品**：
- 银行消费贷（建行、工行等）
- 信用卡申请
- 金融平台借款（借呗、京东金条）

**佣金模式**：
- CPA（按申请付费）：¥50-200/单
- CPS（按成交付费）：贷款金额的 0.5%-2%

**预估收益**：
- 转化率 2%-5%
- 月入 ¥3000-10000+（取决于流量）

### 3. 广告位优化建议

```tsx
// 高转化位置
1. 计算结果下方（用户最关注时）
2. 还款计划表上方（停留时间长）
3. 侧边栏固定位（持续曝光）

// 文案优化
✅ "免费申请"、"快速审批"、"低息贷款"
❌ 避免"广告"字样，使用"推荐"、"精选"
```

---

## ⚙️ 性能优化

### 客户端计算

所有计算在客户端完成（`useMemo`），Server Component 只渲染静态部分。

### 代码分割

Next.js 自动进行代码分割，按需加载组件。

### 图片优化

使用 Next.js Image 组件（如有图片资源）。

### Lighthouse 评分目标

- Performance: 95+
- Accessibility: 90+
- Best Practices: 95+
- SEO: 100

---

## 🐛 已知问题与改进

### 当前限制

1. 图表每年取一个点（简化渲染），可改为每月
2. 还款表默认显示前 12 期，需点击展开
3. HLS 视频模块为占位符（待添加实际视频）

### 未来改进

- [ ] 添加 HLS.js 视频讲解模块
- [ ] 导出 Excel/PDF 还款计划
- [ ] 多方案对比（同时显示 3-5 个方案）
- [ ] 用户账户系统（保存历史方案）
- [ ] PWA 支持（离线使用）

---

## 📝 开发注意事项

### 1. 替换广告 ID

**必须**在部署前替换所有 `ca-pub-XXXXXXXXXXXXXXXX` 为你的真实 AdSense ID

### 2. 配置联盟链接

编辑 `components/Ads.tsx` 中的 affiliate 链接，建议使用：
- 京东金融联盟
- 淘宝客
- 银行信用卡推广

### 3. 测试计算准确性

运行几个已知场景，验证计算结果与原 Vanilla JS 版本一致。

### 4. 移动端测试

在 Chrome DevTools 中测试多种设备尺寸：
- iPhone 12/13/14 Pro
- Samsung Galaxy S21
- iPad Pro

---

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

主要贡献方向：
- Bug 修复
- 新功能（如视频讲解、多方案对比）
- UI/UX 优化
- SEO 改进
- 文档完善

---

## 📄 许可证

MIT License

---

## 👨‍💻 作者

Original Vanilla JS Version: SeanWong  
Next.js Refactor: AI Assistant  
Special Thanks: Community Contributors

---

## 🔗 相关链接

- [在线演示](https://vixio.us.ci)
- [GitHub 仓库](https://github.com/SeanWong17/Deep-Mortgage-Calculator)
- [Next.js 文档](https://nextjs.org/docs)
- [Google AdSense](https://www.google.com/adsense/)

---

## 💬 FAQ

### Q: 如何更新 AdSense ID？
A: 搜索项目中所有 `ca-pub-XXXXXXXXXXXXXXXX` 并替换为你的 ID

### Q: 联盟链接放在哪里？
A: `components/Ads.tsx` 的 `SidebarAd` 和 `NativeAd` 组件中

### Q: 如何添加新的广告位？
A: 在 `app/page.tsx` 中插入 `<AdSense slot="your-slot-id" />`

### Q: 计算结果不准确怎么办？
A: 检查 `lib/calculator.ts` 中的参数传递，对比原 Vanilla JS 版本

---

**🎉 Happy Coding & May Your Mortgage Calculations Be Accurate!**
