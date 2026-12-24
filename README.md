# AI Infra · 工程笔记博客

清爽、克制的纯静态图文技术博客，托管于 GitHub Pages，零构建依赖。

- **线上访问地址**：https://zn0425.github.io
- **GitHub 仓库**：https://github.com/Zn0425/Zn0425.github.io

## 目录结构

```text
.
├── index.html                              # 主页
├── posts/
│   └── qwen36-training-optimization.html   # 首篇图文长文（含 5 张矢量图）
├── assets/
│   ├── style.css                           # 统一视觉样式表
│   └── blog.js                             # 阅读进度条、目录高亮、图表切换
└── README.md
```

## 本地预览

```bash
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

## 新增文章与发布更新

1. 复制 `posts/qwen36-training-optimization.html` 为新文件（如 `posts/<slug>.html`），替换正文、矢量图与右侧目录；
2. 在 `index.html` 的「全部文章」列表中添加一条 `<a class="post-row" href="posts/<slug>.html">`；
3. 提交到本仓库 `main` 分支（本地 `git push` 或通过 GitHub 网页端新增/编辑文件），约 30–60 秒后线上自动生效。
