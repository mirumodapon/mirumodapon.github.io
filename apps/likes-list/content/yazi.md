---
name: Yazi
description: A fast terminal file manager written in Rust
icon: folders
tags: [TUI]
url: https://github.com/sxyazi/yazi
---

## English

### Overview

[Yazi](https://yazi-rs.github.io/) ("duck" in Chinese) is a terminal file manager written in Rust. All I/O is asynchronous, so large folders and previews never block the interface.

- **Previews**: text with syntax highlighting, images, videos, PDFs and archives, shown inline in terminals that support images
- **Keybindings**: Vim-style, fully customizable
- **Plugins**: written in Lua, installed with `ya pkg`
- **Integrations**: `fd`, `ripgrep`, `fzf` and `zoxide` for searching and jumping
- **Others**: tabs, multiple selection, bulk rename and themes (flavors)

### Install

```sh
brew install yazi
```

Add this wrapper to your shell config, so `y` changes the shell's directory to wherever you were when Yazi quits:

```sh
function y() {
  local tmp="$(mktemp -t "yazi-cwd.XXXXXX")" cwd
  yazi "$@" --cwd-file="$tmp"
  IFS= read -r -d '' cwd < "$tmp"
  [ -n "$cwd" ] && [ "$cwd" != "$PWD" ] && builtin cd -- "$cwd"
  rm -f -- "$tmp"
}
```

### Common keys

| Key             | Action                             |
| --------------- | ---------------------------------- |
| `h` `j` `k` `l` | Parent / down / up / enter         |
| `Enter`         | Open the file                      |
| `Space`         | Select                             |
| `y` `x` `p`     | Copy / cut / paste                 |
| `d` `D`         | Move to trash / delete permanently |
| `a` `r`         | Create / rename                    |
| `.`             | Show or hide hidden files          |
| `s` `S`         | Search names (fd) / contents (rg)  |
| `z` `Z`         | Jump with zoxide / fzf             |
| `t`             | New tab                            |
| `q`             | Quit                               |

Configuration lives in `~/.config/yazi/`: `yazi.toml`, `keymap.toml`, `theme.toml` and `init.lua`.

## 中文

### 簡介

[Yazi](https://yazi-rs.github.io/)（「鴨子」的拼音）是用 Rust 寫的終端機檔案管理器。所有 I/O 都是非同步的，打開大資料夾或預覽檔案時，介面都不會卡住。

- **預覽**：有語法高亮的文字、圖片、影片、PDF 和壓縮檔；在支援圖片的終端機裡直接顯示
- **快捷鍵**：Vim 風格，可以完全自訂
- **外掛**：用 Lua 撰寫，透過 `ya pkg` 安裝
- **整合**：搭配 `fd`、`ripgrep`、`fzf`、`zoxide` 搜尋與跳轉
- **其他**：分頁、多選、批次重新命名、主題（flavors）

### 安裝

```sh
brew install yazi
```

在 shell 設定檔加入下面的函式，用 `y` 開啟 Yazi，離開時 shell 就會切換到最後所在的目錄：

```sh
function y() {
  local tmp="$(mktemp -t "yazi-cwd.XXXXXX")" cwd
  yazi "$@" --cwd-file="$tmp"
  IFS= read -r -d '' cwd < "$tmp"
  [ -n "$cwd" ] && [ "$cwd" != "$PWD" ] && builtin cd -- "$cwd"
  rm -f -- "$tmp"
}
```

### 常用按鍵

| 按鍵            | 動作                       |
| --------------- | -------------------------- |
| `h` `j` `k` `l` | 上一層 / 下 / 上 / 進入    |
| `Enter`         | 開啟檔案                   |
| `Space`         | 選取                       |
| `y` `x` `p`     | 複製 / 剪下 / 貼上         |
| `d` `D`         | 丟到垃圾桶 / 永久刪除      |
| `a` `r`         | 新增 / 重新命名            |
| `.`             | 顯示或隱藏隱藏檔           |
| `s` `S`         | 搜尋檔名（fd）/ 內容（rg） |
| `z` `Z`         | 用 zoxide / fzf 跳轉       |
| `t`             | 新分頁                     |
| `q`             | 離開                       |

設定檔放在 `~/.config/yazi/`：`yazi.toml`、`keymap.toml`、`theme.toml` 和 `init.lua`。
