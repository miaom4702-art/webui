# 画师作品集（webui）

一个纯静态的画师作品展示网站，用于收录并展示各位创作者（画师）的头像、简介、代表作品与社交主页。无需后端与数据库，可直接部署到任意静态托管服务。

## 1. 项目解决什么问题

- **给画师一个可长期维护的作品展示页**：不需要搭建服务器或后端，只要有浏览器就能访问。
- **数据与页面分离**：所有画师与作品信息集中在 `data/artists.js`，增删画师或作品时只改数据文件，不用改页面结构。
- **零依赖、易部署**：全部是 HTML/CSS/原生 JavaScript，可直接放到 GitHub Pages、Netlify、Vercel 或任意静态服务器上。

## 2. 主要功能

- **画师目录页（`index.html`）**
  - 以时间线卡片的形式列出所有画师。
  - 每张卡片显示：头像、姓名、标签、简介，以及最多 6 张作品缩略图。
  - 点击卡片进入该画师的详情页。
  - 无数据时显示「暂无画师数据」空状态。
- **画师详情页（`artist.html`）**
  - 通过 URL 参数 `?id=<画师ID>` 动态加载对应画师，参数缺失或找不到时自动跳回目录页。
  - 包含四个区块：全屏主视觉（Hero）、画师介绍（头像 + 标签 + 简介）、代表作品九宫格、社交主页入口。
  - 导航栏支持锚点跳转（画师介绍 / 代表作品 / 社交）。
- **数据驱动渲染**：`data/artists.js` 定义全局对象 `window.ARTISTS_DATA`，目录页与详情页都据此渲染。
- **响应式布局**：针对平板（≤768px）与手机（≤480px）做了适配，作品网格在移动端自动变为两列。
- **体验优化**：图片懒加载（`loading="lazy"`），图片加载失败时自动隐藏；详情页滚动淡入动画（IntersectionObserver）。
- **本地一键启动（`start.bat`）**：启动本地静态服务器（`python -m http.server 8080`），并按脚本配置尝试建立 SSH 隧道以便外网临时访问。

## 3. 安装方法

本项目是纯静态网站，**不需要安装任何依赖或构建步骤**。

1. 克隆仓库：

   ```bash
   git clone https://github.com/miaom4702-art/webui.git
   cd webui
   ```

2. （可选）本地预览。由于浏览器对 `file://` 下的部分资源加载有安全限制，推荐用本地服务器打开：

   ```bash
   python -m http.server 8080
   ```

   然后访问 http://localhost:8080

   也可以直接双击 `start.bat`（Windows），它会启动同样的本地服务器。

> 只要本机安装了 Python 3 即可使用上述命令；若没有 Python，也可直接双击 `index.html` 打开（功能基本可用）。

## 4. 使用方法

### 浏览网站

- 打开 `index.html`（或 http://localhost:8080）进入画师目录。
- 点击任意画师卡片进入详情页，例如 `artist.html?id=umeboshimaro`。

### 添加 / 修改画师

编辑 `data/artists.js`，在 `artists` 数组中按以下结构增删对象；图片放入 `images/` 目录（或项目根目录，路径写对即可）：

```javascript
var ARTISTS_DATA = {
  "artists": [
    {
      "id": "艺术家ID",            // 唯一标识，详情页链接用 ?id= 此值
      "name": "画师名",
      "kana": "罗马音",
      "tag": "标签",               // 如「插画师」「魔裁画师」
      "avatar": "images/头像.jpg",
      "heroImage": "主视觉大图.jpg",
      "heroTitle": "主视觉标题",    // 可留空
      "heroYear": "2022",           // 可留空
      "bio": [                      // 简介，字符串或字符串数组
        "第一段介绍。",
        "第二段介绍。"
      ],
      "socialPlatform": "Pixiv",    // 社交平台名
      "socialUrl": "https://...",   // 主页链接
      "socialText": "关注画师的主页，获取最新作品动态。",
      "works": [                    // 代表作品，详情页展示九宫格
        { "title": "作品一", "desc": "2022", "img": "images/work1.jpg" }
      ]
    }
  ]
};
```

### 部署到静态托管

项目使用相对路径，可直接部署：

- **GitHub Pages**：仓库 Settings → Pages → 选择 `main` 分支根目录。
- **Netlify / Vercel**：导入仓库，构建命令留空，发布目录填仓库根目录即可。
- 或把整个目录上传到任意 Web 服务器。

## 5. 输入输出示例

### 示例一：新增一位画师

**输入**（在 `data/artists.js` 的 `artists` 数组中追加）：

```javascript
{
  "id": "example",
  "name": "示例画师",
  "tag": "插画师",
  "avatar": "images/kiri_avatar.jpg",
  "heroImage": "147344789_p0_master1200.jpg",
  "bio": ["这是一段画师简介。"],
  "socialPlatform": "Pixiv",
  "socialUrl": "https://www.pixiv.net/",
  "socialText": "关注画师的主页。",
  "works": [
    { "title": "作品一", "desc": "", "img": "images/work10.jpg" }
  ]
}
```

**输出**：

- `index.html` 目录页新增一张「示例画师」卡片，显示头像、标签、简介与作品缩略图。
- 访问 `artist.html?id=example`，详情页显示该画师的主视觉、介绍、代表作品九宫格与 Pixiv 入口。

### 示例二：URL 参数与页面行为

| 输入（地址） | 输出（页面行为） |
| --- | --- |
| `index.html` | 显示全部画师卡片列表 |
| `artist.html?id=umeboshimaro` | 显示「梅まろ」详情页 |
| `artist.html?id=kiriania` | 显示「令时焥夏KiriAINa」详情页 |
| `artist.html`（无 `id`） | 自动跳转回 `index.html` |
| `artist.html?id=不存在` | 自动跳转回 `index.html` |

## 目录结构

```
webui/
├─ index.html          # 画师目录页
├─ artist.html         # 画师详情页（含内联样式与渲染脚本）
├─ data/
│  └─ artists.js       # 画师数据（window.ARTISTS_DATA）
├─ js/
│  └─ catalog.js       # 目录页渲染逻辑
├─ css/
│  └─ catalog.css      # 目录页样式
├─ images/             # 画师头像与作品缩略图
├─ *.jpg               # 作品大图 / 主视觉图
└─ start.bat           # Windows 本地服务器启动脚本
```

## 版权说明

- 本项目的**代码**（HTML/CSS/JavaScript）以 [MIT License](LICENSE) 开源。
- `images/`、根目录的 `*.jpg` 等**画师作品与图片素材，版权归各自画师/作者所有**，不在 MIT 许可范围内，请勿用于商业用途或二次分发。

## License

[MIT](LICENSE)
