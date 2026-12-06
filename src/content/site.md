---
# 网站名称（显示在浏览器标签页、导航栏、首页封面和页脚）
siteName: "xxx的小站"

# 站点域名（显示在导航栏旁与页脚，留空则不显示）
domain: "amaoto.me"

# 网页默认描述（用于 SEO / RSS）
tagline: "种一棵树最好的时间是十年前，其次是当下。"

# 首页封面随机标语池（每次打开或刷新页面从中随机显示一句）
taglines:
  - "种一棵树最好的时间是十年前，其次是当下。"
  - "今朝有酒今朝醉，明日愁来明日愁。"

# 浏览器标签页失去焦点（切换标签页或切走窗口）时显示的标题
tabAwayTitle: "再回来看看嘛"

# 切回页面时短暂显示的欢迎标题（停留一会儿后自动恢复原标题）
tabBackTitle: "欢迎回来呀 (◍•ᴗ•◍)♡"

# 「欢迎回来」标题停留时长（毫秒，2600 = 2.6 秒）
tabBackDurationMs: 2600

# 页脚网络状态信息（真实检测连接延迟、协议与节点信息）
showNetworkInfo: true
supportedProtocols: "HTTP/2 · HTTP/3 (QUIC) · IPv6"
recommendQuic: true

# 建站日期（用于页脚自动计算「运行 X 天」，留空则不显示该徽章）
launchDate: "2026-11-22"

# 页脚「今天第 N 位路过这里的人」访客统计（配置 Cloudflare D1 数据库并接入 /api/visitor/today 后改为 true）
enableVisitorCounter: false
---

# 站点配置说明

直接编辑上方 `---` 之间的字段并保存即可生效（开发模式下会自动刷新）：

- `siteName`：网站名字，例如改成你喜欢的昵称 +「的小站」。
- `domain`：你的域名标识，不需要可以改成 `""`。
- `tagline`：首页封面显示的一句话。
- `tabAwayTitle`：页面失去焦点或切到其他标签页时，浏览器标签栏显示的文字。
- `tabBackTitle`：切回本页时短暂显示的欢迎文字（支持颜文字）。
- `tabBackDurationMs`：欢迎标题停留多久后恢复正常标题（单位：毫秒）。
- `showNetworkInfo`：是否在页脚显示连接延迟、节点、当前协议与支持协议。
- `supportedProtocols`：网站支持的协议展示文案（上线后若服务端下发 `Alt-Svc: h3` 也会自动识别）。
- `recommendQuic`：当访客使用 TCP 且站点支持 QUIC 时，是否显示温和的切换 QUIC 提示。
- `enableVisitorCounter`：是否开启真实访客计数（未接数据库前保持 `false` 自动隐藏，接好 `/api/visitor/today` 后改为 `true`）。
