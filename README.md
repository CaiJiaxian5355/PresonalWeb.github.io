# PresonalWeb

Make my own world, record everything.

## 站点地址（GitHub Pages）

- 博客首页：https://caijiaxian5355.github.io/PresonalWeb/
- 个人成长记录（TO-DO 清单）：https://caijiaxian5355.github.io/PresonalWeb/todo.html

## 目录说明

- 仓库根目录为 GitHub Pages 静态站点产物，由本地 Hexo 项目（myblog）构建生成。
- `todo.html`：个人成长 TO-DO 清单，纯静态页面，勾选进度保存在浏览器本地（localStorage），无需联网登录。
- 博客源码保留在本地 `myblog` 目录；修改文章后重新 `hexo clean && hexo g` 构建，再把 `public` 产物同步到本仓库。

## 本地预览

在 `myblog` 目录下执行：

```bash
npm install
hexo server --port 4000
```

浏览器打开 http://localhost:4000 预览。
