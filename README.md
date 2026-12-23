# 一个字的一生 · The Life of a Character

**甲骨文 → 小篆 → 繁体 → 简体** —— 看一个汉字三千年的样子。
*Oracle Bone → Small Seal → Traditional → Simplified: three thousand years of a Chinese character, on a single page.*

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Live Demo](https://img.shields.io/badge/demo-online-success)](https://han-dh.github.io/yigezi/)
[![GitHub stars](https://img.shields.io/github/stars/Ivan666jjj/yigezi?style=social)](https://github.com/han-dh/yigezi/stargazers)

**▶ 打开就试**：<https://han-dh.github.io/yigezi/#z=江> —— 把“江”换成任意汉字，无需安装，可离线使用。

> **古文字数据工程与评测的旗舰数据产品**：把甲骨文、小篆、《说文》、中古/上古音与谐声系列对齐到同一个字页——既给人看，也给模型团队做**可核验的字形数据入口**。

---

## 这是什么

输入任意汉字，一页看完它的**形、音、义、族**：

| 维度 | 内容 |
|---|---|
| **形** | 甲骨文 → 小篆 → 繁体 → 简体（四体时间轴，从商代一路到今天的演变，带年代标注） |
| **音** | 现代拼音 · 中古音反切与音韵地位 · 上古音拟音（《广韵形声考》） |
| **义** | 《说文解字》原文 + 反切 + 部首 + 卷次 + 重文 |
| **族** | 谐声系列（同声符字族，可点击跳转） |

外加：

- **古文字纠正**：部分字给出「《说文》说 ××，甲⾻文实为 ××」的对照
- **三种配色**：宣纸 / 碑拓 / 藏经
- **导出**：单字 JPG 图片、GIF 演变图（含自研 GIF 编码器），支持批量导出
- **`#z=字` 参数**：`index.html#z=江` 直接打开某个字，方便分享
- 单页应用，**整目录离线可用**（数据与字体外置在 `data/`、`seal-slices/`，不联网、不依赖对方装字体）

## 收录规模

| 项目 | 数量 |
|---|---|
| 小篆字形 | **10,249** |
| 甲骨文字形 | **1,425**（已释甲骨文的客观上限） |
| 《说文》释义 | **9,815** |
| 谐声系列 | **740** 组 |
| 中古音 | **7,964** |
| 上古音拟音 | **2,963**（另 200 字用 Baxter-Sagart） |

> 查不到的一律显示「—」，不编造数据。

## Use in your model / dataset

- **字段与下载格式**：见 [`data/SCHEMA.md`](data/SCHEMA.md)
- **数据文件**：`data/shuowen.json`（Unicode 汉字 → 形 / 音 / 义 / 族字段）；字形图版 `seal-slices/`；甲骨文字体 `orac.woff2`
- **许可**：代码 MIT；第三方来源与授权见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) 与 `licenses/`
- **引用**：见 [`CITATION.cff`](CITATION.cff)
- **适合做什么**：字形—字符对齐、字形生成 / 识别评测、古音与谐声关系研究、字形教学与可视化
- **已知边界**：甲骨文只收已释字；上古音为拟音；《说文》释义以通行本为准（详见下文「数据来源与授权」与「已知局限」）

## 本地使用

下载 `index.html`、`data/shuowen.json`、`seal-slices/`、`orac.woff2` **保持同样目录结构**，双击 `index.html` 即可。

## 数据来源与授权

| 数据 | 来源 | 授权 |
|---|---|---|
| 小篆字形 | [开元小篆](https://github.com/frankslin/kaiyuan-small-seal-font) ＋ 全字库说文解字 | OFL-1.1 / OGDL-Taiwan-1.0 |
| 甲骨文字形 | [Oracular 鏡原甲骨文](https://oracular.azurewebsites.net/)（Peichao Qin） | SIL OFL-1.1 |
| 《说文》释义·反切 | [shuowen.org](http://www.shuowen.org/) 数据库 | Apache-2.0 |
| 简繁映射 | [OpenCC](https://github.com/BYVoid/OpenCC) | Apache-2.0 |
| 中古音（反切·音韻地位·轉寫） | [PHONO-ML Database](https://github.com/alxdrdelaporte/PHONO-ML_database)（CRLAO/CNRS，Guillaume Jacques 主持） | CC BY 4.0 |
| 上古音拟音 | [廣韻形聲考](http://www.kaom.net/sgy_bzd.php)（古音小镜） | 来源站未明示授权，再分发前请与站方确认 |
| 上古音（补充） | Baxter & Sagart, *Old Chinese: A New Reconstruction*（2014） | CC BY 4.0 |
| 中古音／上古音朗读音频 | [廌言 Zhiyan](https://huggingface.co/CinixChen/Zhiyan)（CinixChen），音频托管于 [shijing-guyin-audio](https://github.com/Ivan666jjj/shijing-guyin-audio) | Qieyun TTS Model License v2.1 第 1 条（生成内容可分发；本仓库不含模型权重） |
| 现代音朗读音频 | 预生成普通话朗读（Microsoft Edge TTS，`zh-CN-YunyangNeural`），托管于同音频仓库；失败时回退浏览器 `speechSynthesis` | 仅供学习与展示；AI 合成示意 |

详见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。

## 已知局限

- **甲骨文只覆盖 1,425 字** —— 这是甲骨学界的客观上限（已释字约 1,600），换字体也突破不了
- **《说文》的文字说解本身有系统性错误** —— 许慎成书于东汉，未见甲骨文，传统所称「释形、释义、引例、分部、妄羼」五误即是。本页只标注、不篡改，因为「东汉人怎么理解这个字」同样是知识
- **中古音／上古音未覆盖全部字**（7,964 / 3,163），多音字只取一个主要读音
- **朗读**：现代音按 1,131 个带调音节预生成普通话音频（覆盖全部 9,815 字），加载失败回退浏览器系统语音；中古音按《广韵》小韵预生成廌言拟音音频，覆盖 7,959 / 7,964 个有中古音的字，多音字可分别播放；上古音对有拟音的 3,163 字按 2,119 条去重拟音（《广韵形声考》／B-S）预生成廌言合成音频，仅作读音示意。中古/上古拟音均为学术构拟，不等于历史真实读音
- **上古音主体已改用《广韵形声考》拟音**（2,963 字）；形声考未收的 200 字仍用 Baxter-Sagart，页面标 `B-S`
- **谐声系列**由《说文》「从××聲」自动归并，个别字可能因释文异文而归属有误
- 上古音构拟与中古音转写均为**学术构拟**，非历史真实读音

## 技术说明

- 单页 HTML + 内联数据，无框架、无依赖
- 字体用 `pyftsubset` 按需子集并按 Unicode 分片（完整字体 25.8 MB → 16 片共 8.5 MB woff2，浏览器只取用到的片）
- 自写 **GIF89a 编码器**（固定调色板 + LZW）—— 浏览器原生不支持 GIF 编码
- 演变动画、导出功能均为 Canvas 实现

## 许可

本项目的**代码**以 MIT 许可发布（见 `LICENSE`）；**所收录数据**的版权与授权遵循上表各来源，再分发时请保留 `THIRD_PARTY_NOTICES.md` 中的声明。

## 缘起

一位学汉语言文学的朋友和她舍友聊出来的点子：既然电脑里已经有小篆和甲骨文字体了，能不能做一个"查一个字就能看到它怎么来的"页面，好分享、又有专业性。于是有了这个。
