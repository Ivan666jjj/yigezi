# data/shuowen.json 字段说明

- 文件：`data/shuowen.json`（UTF-8 JSON，约 1.5 MB）
- 结构：`{ "<Unicode 汉字>": { ...字段 } }`，例如 `data["一"]`

| 字段 | 含义 | 示例 |
|---|---|---|
| `e` | 《说文解字》释义原文 | 惟初太始，道立於一…… |
| `p` | 现代汉语拼音 | yī |
| `f` | 中古音反切 | 於悉切 |
| `mc` | 中古音拟音（Baxter 等） | 'jit |
| `pos` | 音韵地位（摄 / 开合 / 等 / 声 / 韵 / 母） | 臻開三入眞影 |
| `oc` | 上古音拟音（《广韵形声考》，部分为 Baxter-Sagart） | 按数据文件实际值 |
| `ocsrc` | 上古音来源；`bs` 表示 Baxter-Sagart | bs |
| `r` | 《说文》部首 | 一 |
| `v` | 《说文》卷次 | 01 |
| `w` | 重文 | 弌 |

- 字形图版与字体：`seal-slices/`（小篆字形切片）、`orac.woff2`（甲骨文字体）
- 缺失值：查不到即缺字段，页面显示「—」，不做推断补全
- 许可：代码 MIT；字形、释义、音韵数据的第三方来源与授权见 `THIRD_PARTY_NOTICES.md` 与 `licenses/`
- 引用：见 `CITATION.cff`

## posaudio.json

`data/posaudio.json` maps each 6-char 音韻地位 segment in `shuowen.json` (e.g. `通開三平東幫`) to a 《廣韻》小韻号 used by the pre-generated Zhiyan audio (`audio/syl/zhiyan/<id>.mp3` in the `shijing-guyin-audio` repository). It is derived from `tshet-uinh-data` / `tshet-uinh-examples` (CC0 / MIT) and `shijing-guyin-audio/data/meta.json`; 3,111 entries cover 7,959 of 7,964 characters with 中古音.


## pyaudio.json

`data/pyaudio.json` maps each modern pinyin reading in `shuowen.json` (`p`, with tone mark) to a pre-generated Edge TTS audio id (`audio/syl/modern/<id>.mp3` in the `shijing-guyin-audio` repository). 1,131 entries cover all 9,815 characters in `shuowen.json`; the page falls back to browser `speechSynthesis` if the audio fails to load.

## ocaudio.json

`data/ocaudio.json` maps each exact Old Chinese reconstruction string in `shuowen.json` (`oc`, e.g. `*pəm`, `*m-tˤ<r>aŋ`) to a pre-generated Zhiyan audio id (`audio/syl/oc/<id>.mp3` in the `shijing-guyin-audio` repository). 2,222 strings / 3,163 characters map to 2,119 deduplicated normalized readings. Parentheses, brackets, angle brackets and combining voiceless ring marks are simplified for synthesis; audio is an illustrative reading of the reconstructed IPA, not a historical recording.
