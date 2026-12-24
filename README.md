# Weijia Fan 的个人主页

静态 HTML 网站，直接编辑根目录的 `index.html` 即可更新主页，无需安装依赖或构建。

## 目录

```text
├── index.html                 主页内容
├── assets/
│   ├── CV/                    当前中英文简历
│   ├── css/stylesheet.css     主页样式
│   ├── js/
│   │   ├── news.js            新闻列表可视高度
│   │   └── gallery.js         照片墙大图预览
│   └── image/
│       ├── profile/           个人照片
│       ├── logos/             学校标志
│       ├── photo/             摄影作品
│       └── albums/            专辑封面
└── _archive/
    ├── cv/                    历史简历
    ├── images/                备用图片和图表
    └── legacy/                旧版样式与脚本
```

## 本地预览

在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，然后打开 <http://127.0.0.1:8000/>。

## 更新内容

- 更新简历时，将旧版按日期保存到 `_archive/cv/`，例如 `resume_en_weijia_20260112.pdf`。新版沿用 `assets/CV/resume_en_weijia.pdf` 和 `assets/CV/Resume_zh_weijia.pdf`，注意大小写。
- 添加新闻时，将最新条目放在 `.news-list` 开头。页面默认显示前五条，其余可滚动查看。
- 添加照片时，在 `assets/image/photo/` 放入图片，并在 `.image-wall` 中添加带有 `alt` 和 `loading="lazy"` 的图片标签。预览脚本会自动绑定点击事件。
- 主页只引用 `assets/` 下的本地资源。归档文件仍保存在仓库中，请勿放入隐私资料。
