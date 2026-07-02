# 林光影 · 独立摄影师宣传站

极简扁平化 + 莫兰迪胶片风个人摄影静态网站。技术栈：**Vue 3 + Vue Router + Tailwind CSS v3 + Font Awesome**。

## 页面结构

| 路由 | 页面 |
|------|------|
| `/` | 首页 — 全屏轮播、业务入口、双机介绍、简介、作品预览 |
| `/portfolio` | 作品合集 — 六大分类瀑布流画廊 |
| `/style` | 拍摄风格 & 索尼 / 富士 / 布光介绍 |
| `/service` | 服务报价 — 套餐卡片 |
| `/testimonial` | 客片好评 |
| `/contact` | 预约联系 — 表单 + 拍摄须知 |

## 本地开发

```bash
npm install
npm run dev
```

浏览器打开终端提示的地址（默认 `http://localhost:5173`）。

## 自定义内容

编辑 **`src/data/site.js`** 即可统一修改：

- 摄影师昵称、标语、地区、微信 / 电话 / 邮箱
- 六大业务分类与作品图片 URL
- 索尼 / 富士 / 布光文案
- 套餐报价与客片好评
- 拍摄须知

将 `portfolioItems`、`heroSlides` 等中的 Unsplash 占位图替换为你自己的实拍作品路径（可放在 `public/works/` 下，引用为 `/works/xxx.jpg`）。

## 构建 & 部署

```bash
npm run build
```

产物在 `dist/` 目录。

### GitHub Pages

1. `vite.config.js` 中设置 `base: '/你的仓库名/'`
2. 构建后把 `dist` 推送到 `gh-pages` 分支，或使用 Actions 自动部署

### 阿里云 / 腾讯云静态托管

上传 `dist` 目录全部文件到 OSS / COS 静态网站即可。

## 表单说明

当前预约表单为**纯前端演示**。正式上线可：

- 引导用户提交后添加微信（已内置提示）
- 对接 [Formspree](https://formspree.io) 等免费表单服务
- 使用金数据、腾讯问卷等外链
