# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Added `finicky/lib.ts` shared helpers and `finicky/finicky.example.ts`; the live
  `finicky/finicky.ts` is gitignored and symlinked to `~/.finicky.ts`

## [0.1.0] - 2026-11-09

### Added

- Added initial dotfiles setup
- Added `nvim` terminal and file tree enhancements
- Added AeroSpace split-screen tiling
- Added VS Code shell integration
- Added `.zshrc.local` for machine-local secrets
- Added auto-install of LSP servers in `nvim`
- Added `ssm-env-sync.sh` to sync selected secrets from AWS SSM into `.zshrc.local`

### Changed

- Changed shell configuration
- Changed the `nvim` theme to catppuccin
- Changed the `nvim` cheatsheet
- Changed AeroSpace to keep personal app rules in gitignored `aerospace/aerospace-personal.toml`, merged by `aerospace/sync-config.sh`
- Changed the `btop` config to v1.4.6
- Changed the `starship` symlink to a real file and cleaned up `.zshrc`
- Changed configs for speed and updated `README.md`
- Changed `nvim-treesitter` to the `main` branch for Neovim 0.12
- Changed `README.md` and `setup.sh` for Neovim 0.12
- Changed AeroSpace tile rules to live in the base config, and windows now un-float on workspace move
- Changed the `nvim-surround` config to the v4 keymaps API
- Changed the `nvim` theme, treesitter, file tree and git keybindings
- Changed `ghostty` to catppuccin frappe and `nvim` to everforest

### Fixed

- Fixed AeroSpace window management and terminal fonts
- Fixed AeroSpace config sync failing with stow symlinks
- Fixed process leaks from `on-focus-changed` exec-and-forget in AeroSpace and SketchyBar; the hook is removed
- Fixed garbled terminal output
- Fixed Neovim startup errors from the `nvim-treesitter` master-branch fallback; the fallback is removed
- Fixed missing `nvim-tree` diagnostic glyphs; signs are defined again
- Fixed the AeroSpace catch-all rule failing on AeroSpace 0.21; it now sets `if`
