# 第三方数据来源与授权声明

本项目**所收录的字形、释义与音韵数据均来自第三方**，版权与授权如下。
再分发本页面（含导出的图片）时，请一并保留本文件的声明。

---

## 1. 字形

### 1.1 小篆 —— 开元小篆（主要来源）

- 来源：<https://github.com/frankslin/kaiyuan-small-seal-font>
- 授权：**SIL Open Font License 1.1**（全文见 [`licenses/OFL-1.1.txt`](licenses/OFL-1.1.txt)）
- 说明：将《说文解字》公版刻本扫描切字、逐字描摹为矢量字形，覆盖 Unicode 18.0 篆书区全部 11,328 个码位
- 义务：保留版权声明与 OFL 全文；**衍生字体不得单独使用 "Kaiyuan" 作为字体名**

### 1.2 小篆 —— 全字库说文解字（补充）

- 来源：<https://www.cns11643.gov.tw>（数位发展部）
- 授权：**《政府资料开放授权条款 - 第 1 版》**（OGDL-Taiwan-1.0）
- **显名义务（OGDL 强制条款）**：

  > 數位發展部，CNS11643中文標準交換碼全字庫網站，https://www.cns11643.gov.tw

  OGDL 明定「未尽显名标示义务者，视为自始未取得开放资料之授权」，故此句不可省略。

### 1.3 甲骨文 —— Oracular 鏡原甲骨文

- 来源：<https://oracular.azurewebsites.net/>（作者 Peichao Qin，「镜原甲骨数字平台」）
- 授权：**SIL Open Font License 1.1**
- 字库版权登记号：国作登字-2024-F-00223767

---

## 2. 《说文解字》数据

- 来源：<http://www.shuowen.org>（数据仓库 `shuowenjiezi/shuowen`）
- 授权：**Apache License 2.0**
- 内容：字头、《说文》原文、反切、拼音、部首、卷次、重文

## 3. 简繁映射

- 来源：**OpenCC** <https://github.com/BYVoid/OpenCC>
- 授权：**Apache License 2.0**

## 4. 中古音

- 来源：**PHONO-ML Database** <https://github.com/alxdrdelaporte/PHONO-ML_database>
- 机构：Centre de recherches linguistiques sur l'Asie orientale (**CRLAO**), CNRS UMR 8563
- 作者：Guillaume **JACQUES** 主持，Alexander **DELAPORTE** 开发
- 授权：**Creative Commons Attribution 4.0 International**（CC BY 4.0）
- 内容：26,224 组字／转写对（20,276 字）的**中古音转写**（Baxter-Sagart 记法）、反切、音韵地位
- DOI：[10.5281/zenodo.17349142](https://doi.org/10.5281/zenodo.17349142)
- 参考：Baxter (1992) *A Handbook of Old Chinese Phonology*；Jacques (2021) *Middle Chinese*

## 5. 上古音拟音

### 5.1 主要来源：《广韵形声考》

- 来源：古音小镜 <http://www.kaom.net/sgy_bzd.php>
- 内容：按谐声域组织的「上古音參考」列，本项目取其中的拟音，覆盖 2,963 字
- 授权：**来源站未明示开放授权**。本项目仅作个人学习与学术展示用途；再分发、商用或二次开发前，**请先与古音小镜站方联系确认**
- 说明：上古音为拟音，非历史真实读音；同一字在不同体系下拟音不同，引用时请注明体系

### 5.2 补充：Baxter & Sagart (2014)

- 用于《广韵形声考》未收的 200 字，页面上标 `B-S`
- 来源：Baxter, William H. & Laurent **Sagart** (2014). *Old Chinese: A New Reconstruction*. Oxford University Press（官方补充材料）
- 授权：**CC BY 4.0**

## 5.3 中古音／上古音朗读音频（廌言 Zhiyan）

- 模型：**Zhiyan**（CinixChen）<https://huggingface.co/CinixChen/Zhiyan>，按《切韵》音系训练的 IPA 输入语音合成模型
- 音频：本项目预生成的朗读，托管于 <https://github.com/Ivan666jjj/shijing-guyin-audio>
  - 中古音：`audio/syl/zhiyan/<小韵号>.mp3`（按《广韵》小韵，3,884 条）
  - 上古音：`audio/syl/oc/<编号>.mp3`（按《广韵形声考》／B-S 拟音符号去重后 2,119 条，覆盖 3,163 字；复杂括号／增音记号为面向合成所做的简化，仅作读音示意）
- 授权：**Qieyun TTS Model License v2.1** 第 1 条允许分发生成内容；本仓库**不包含模型权重**，也不提供模型推理服务
- 说明：音频为 AI 合成的学术拟音示意，不是历史真实录音；中古音≠《诗经》时代音；上古音为据拟音符号的近似合成，不能作为音值定论；引用与展示请保留 cinix / Zhiyan 署名与「AI 合成」标注

## 5.4 现代音朗读音频（Microsoft Edge TTS）

- 服务：Microsoft Edge 在线文本转语音（`zh-CN-YunyangNeural` 音色）预生成，托管于 `audio/syl/modern/<id>.mp3`
- 内容：按 `data/shuowen.json` 的拼音去重为 1,131 个带调音节，覆盖全部 9,815 字；仅为学习朗读示意，非普通话教学标准音
- 说明：浏览器在线播放失败时回退到用户设备的 `speechSynthesis` 系统语音；音频为 AI 合成，不包含任何模型权重

## 6. 明确未采用的来源（供参考）

| 来源 | 未采用原因 |
|---|---|
| 小學堂文字學資料庫（中研院/台大） | 字形图片虽为 CC0，但**字音数据的授权官方声明"仍在研议中"**，且下载页受访问限制 |
| 汉典 zdic.net | 授权口径不一（官网条款页称 CC0，维基百科指出字典部分实际为 CC BY-NC-ND 2.5），商业使用有风险 |
| 季旭昇《说文新证》 | 有版权的现代专著，且 OCR 质量不佳；本页「古文字纠正」条目为据古文字字形事实自行撰写 |

---

## 引用建议

学术使用请引用上述**原始来源**，而非本页面：

```
Baxter, W. H. & Sagart, L. (2014). Old Chinese: A New Reconstruction. Oxford University Press.
Jacques, G. & Delaporte, A. PHONO-ML Database. CRLAO, CNRS. https://doi.org/10.5281/zenodo.17349142
許慎撰、徐鉉校定《說文解字》. 数据来源：shuowen.org
```
