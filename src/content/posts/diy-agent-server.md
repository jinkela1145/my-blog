---
title: "自己动手折腾一台 Windows AI Agent 服务器"
description: "被日常打卡烦到眼馋各种 AI Agent，干脆先在 VMware 里用 Windows 11 IoT + Hermes + OfficeMCP 搭一台能在微信里干活的 Agent。"
pubDate: "2026-11-28"
category: "折腾记录"
tags: ["AI Agent", "Windows", "Hermes", "MCP"]
weather: "晴"
mood: "不错"
readingTime: "6 min"
human: "100%"
---

最近我被班级里面的什么什么打卡之类的项目弄得很烦，而且最近看到网上的一些 AI Agent，比如 `Meta Muse`、`Claude Duet`，还有 `Grok Bot`，直接把任务发给它就能直接帮忙注册账号，甚至连接服务器搭建节点，看得我流口水了。苦于网络环境没法注册 `Meta Muse`（买不起原生 IP 节点😭），Claude 账号刚被封掉（可恶的 A\😡），于是决定不如自己动手，搭建一个属于自己的 Agent 服务器，顺便可以发给我的一些小伙伴使用制作文档等 feature。

不过先不急着挑选硬件，让我们先试着在 VMware 跑通吧。未来我打算迁移到实体机，运行在一个 Windows Server 系统的 Hyper-V 上面，因为我打算同时跑一个 Linux 实例搭建 Minecraft 服务器，同样运行在 Hyper-V 上面（学生可以在 Azure 免费获取 Windows Server 教育版的激活码，虽然...可以使用 KMS 激活）。

## 为什么选 Windows 11 IoT

系统方面我选择的是 `Windows 11 IoT` 版本，所以为什么不用更轻量的 Linux 呢？当时是考虑到因为 Linux 没有原生的 Office 软件，由于有些时候需要用到它帮我做一些 PPT 或者 Word 之类的，如果只是让 AI 通过 Python 来生成的话，可能会出一些问题，但是 AI 可能察觉不到；所以安装 Office 之后，配置一下 `OfficeMCP`，让 Agent 去检查一下效果，然后修改。另外就是或许让 AI 帮我访问网页时，Windows 系统触发人机验证的概率会小些？（我也不确定，这种说法可能有点牵强😂）

## 系统安装与环境配置

首先第一步就是下载 Windows 11 IoT 镜像。这个镜像不要去[微软官网地址](https://www.microsoft.com/zh-cn/evalcenter/download-windows-11-iot-enterprise-ltsc-eval)下载，因为在这里下载的是只能使用 90 天的测试版，到期之后需要重置，很麻烦，建议去 [MAS](https://massgrave.dev/windows_ltsc_links) 找 `Windows 11 IoT Enterprise LTSC 2024` 下载（别问我怎么知道的😭）。

在 VMware 安装的时候可以先不选择安装映像，在选择操作系统时先选择 `Windows 10`，然后根据电脑的性能和需求等分配内存等。注意，为了以后往 Hyper-V 迁移方便，硬盘建议选择**存储为单个文件**，这样以后往 Hyper-V 迁移更方便，只需要转换虚拟磁盘格式即可。完成后，再右键新建的虚拟机，点击 `Settings`，然后点击 `CD/DVD`，选择你下载的 Windows 安装映像文件，就可以开始虚拟机的安装了。

安装好后可以打开 `Settings -> Time & Language -> Language & Region -> 添加一个中文（简体）`，等待它下载完以后把它移动到最上面，注销再登录就可以把语言改成中文了。由于我也不是看不懂英文，所以我就没改——**注意，这里埋了一个伏笔。**

在 `C:/` 下面创建一个 `Agent_Workspace` 用于让 Agent 干活的目录。

然后是需要恢复 `Winget`。由于我们装的是 IoT 版本，系统镜像默认精简掉了微软商店和 `winget`，恢复的方法是右键任务栏的 Windows 徽标键，点 **Windows PowerShell (管理员)**，复制这些官方模块的修复指令粘贴进去执行（中途如果弹窗或者提示是否信任 `PSGallery` 仓库，直接输 `Y` 回车即可）：

```powershell
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
Install-PackageProvider -Name NuGet -Force
Install-Module -Name Microsoft.WinGet.Client -Force -Repository PSGallery
Repair-WinGetPackageManager -Force -Latest
```

安装好之后就可以开始配置环境了，首先就是 `Python`、`uv` 和 `Node.js`：

```powershell
winget install --id=Python.Python.3.12 -e
winget install --id=OpenJS.NodeJS.LTS -e
winget install --id=astral-sh.uv -e
```

Python 我用的是 `3.12`，可能会稳定一些吧，不过其实你也可以考虑只安装 `Node.js` 和 `uv`，让 `uv` 去管理 Python，这个我暂时先不考虑了。

然后是 Office 三件套，这个可以去 [Office Tool Plus](https://www.officetool.plus/zh-cn/) 下载部署软件，然后在里面选择 PowerPoint、Excel 和 Word 开始部署 `Office 2024 LTSC` 版本，部署完成以后在 PowerShell 输入：

```powershell
irm https://get.activated.win | iex
```

选择 `Ohook` 可以激活 Office，然后打开 Office 建议把更新关掉，防止出现一些不必要的麻烦；Windows 的更新建议也是先进行更新一次然后关掉。当然，可能有些安全更新少了也不好，所以以后我们想办法把更新时间给定到比如每月 20 号。

## 微信自动化与 Hermes

由于要用到微信自动化，所以我通过 Python 安装了个 `wechatauto`，直接运行 `pip install wechatauto-replica` 就可以完成安装。打开微信，运行：

```powershell
python -m wechatauto
```

这时候屏幕会打印：

```text
wechatauto 1.2.10 —— 记不住命令就跟着提示走。输入 0 退出。
  ......
  8. 体检：账号 / 密钥 / 控件树
  ......
  0. 退出
要做什么？
```

按 `8`，等待数据库解密以后，点击 `4`发送消息，然后会打印一些微信聊天列表联系人，输入文件传输助手的序号，然后输入你要发送的消息。但是因为前面我没把系统语言改成**中文**，所以出现了：发消息时它强行最小化了 3 个窗口抢焦点（`自动最小化遮挡窗口 3 个`），而且因为数据库里叫 `文件传输助手`、但英文系统下微信界面显示的是 `File Transfer`，UI 匹配失败后它回退去调 Windows 原生 OCR 组件（`_winsdk`），结果因为 `File Transfer` 不是 `文件传输助手` 导致失败。

emm，这时候我突然想起来我好像不光要使用微信聊天的功能，还要让它帮我做一些群里面的比如小程序答题之类的任务...

不过既然来都来了，先试着用微信原生支持的 `OpenClaw` 接口先跑起来，让它帮我做个简单的办公任务吧。首先是安装 `Hermes`：

```powershell
iex (irm https://hermes-agent.nousresearch.com/install.ps1)
```

安装好之后输入 `hermes setup`，然后等待完成以后选择 `2. Full setup`，然后就是填写自己的 API Key，再运行 `hermes gateway setup`，选择 `weixin`。这时候应该会打印一个二维码，但是我的电脑没有成功打印，显示了一个链接，这个直接复制了去 Bing 搜索“二维码生成”，把链接粘贴到网页自带的二维码生成器，然后用微信扫描这个二维码就可以开始设置你的 bot 了。

给你的 bot 发一个消息，它会回复你什么什么要你在服务器执行它那个命令一次，把这些命令复制到服务器执行一遍就好：

![Hermes 微信首次配对提示](./images/hermes-weixin-pairing.png)

然后就是安装一下 `officemcp` 和无头浏览器了：

```powershell
pip install officemcp
uvx playwright install chromium
winget install -e --id Microsoft.VCRedist.2015+.x64 --accept-package-agreements --accept-source-agreements
```

然后执行：

```powershell
$configPath = "$env:USERPROFILE\.hermes\config.yaml"
if (-not (Select-String -Path $configPath -Pattern "officemcp" -Quiet)) {
    Add-Content -Path $configPath -Value "`nmcp_servers:`n  officemcp:`n    command: `"C:/Program Files/Python312/python.exe`"`n    args:`n      - `"-m`"`n      - `"officemcp`""
}
```

把 `office MCP` 加进 Hermes 的配置里面，让 AI 可以调用到它。**或者**可以使用 `notepad "$env:USERPROFILE\.hermes\config.yaml"` 手动在下面添加 MCP 服务。

最后可以把手动审批关掉，执行：

```powershell
hermes config set approvals.mode "off"
```

重启 Hermes：

```powershell
hermes gateway
```

这样你就可以在微信通过聊天让 AI 干活了，例如：

> 帮我做一份关于物联网应用场景的 10 页 PPT，做完调用 Office 打开检查一下排版有没有文字重叠，改好后发给我。

## 目前的问题与一点想法

最后说说目前仍然存在的一些问题吧：

1. 微信自动化目前仍然没有做好。
2. Hermes 只适合一个人用，但是既然都专门搭建服务器了，我一个人也用不完这些资源，我希望能分给很多人用。
3. 国内大多数软件网页版是残血的...

然后说说我的一些想法吧。

干脆就是可以 root 一个手机，挂载到电脑下面，手机不运行任何 Agent，通过解密微信数据库的方法读取信息，然后通过模拟点击发送信息，虽然可能会慢点，但是概率上几个人同时发送信息的概率可能不太高。这样的话也可以让 Agent 帮我完成一些比如群报数、或者一些答题竞赛的工作，或者在群里面回复“收到”（可以约束一下：如果前面有 3 个人已经发过就回复，然后直到下一轮不一样的消息）。

给 Agent 单独注册一个微信，开通微信支付功能，这样可以让它实现我给它转账、它帮我买东西等。同时我想到目前仍然有一些老人不会使用智能手机，或许可以考虑把 root 过的手机转出来 `SIP` 服务，让他们给我的这个 Agent 的手机号打电话，然后说出自己的地址、想要的东西等，让 Agent 帮助购买。可以给 Agent 一张银行卡，当然限额可以低一些，不要放太多钱，让用户可以先买东西，等到月底给他们发一条短信，就是“你这个月欠多少钱，请去银行给 `xxxxxxxxxxxxxxxx` 卡号汇款”。

另外就是可以让 Agent 在没事的时候去 Bilibili、X 上刷刷视频、帖子之类的，把觉得好看的转发给我。

用户或许可以存储在数据库里面？表结构大概就是：

```sql
CREATE TABLE user (
  id TINYINT UNSIGNED PRIMARY KEY COMMENT '除非你有255个以上的好朋友，不然tinyint就够了',
  permission TINYINT UNSIGNED DEFAULT 1 NOT NULL COMMENT '权限（我目前是想分5个，我自己,朋友（可以使用购物feature和不可用），其它和访客,但是访客也没必要进数据库，所以3个就够了）',
  wx_id VARCHAR(32),
  phone_number VARCHAR(20),
  memory TEXT
);
```

这样，当然，如果只考虑存储国内的手机号可以考虑 `VARCHAR(11)`，而且这是按照 MySQL 语法写的，到时候我大概是不会用 MySQL 的。什么你问我为什么突然要写一段 SQL 语句？我刚学的 SQL 来炫技不行吗😤。

写了这么多了啊，我该睡午觉了，再见🫡。
