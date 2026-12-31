---
title: Keyboard shortcuts
description: Every shortcut of PlumeSQL that you can change, on macOS, Windows and Linux.
---

# Keyboard shortcuts

Where VS Code has a shortcut for the same thing, PlumeSQL uses it. Each can be changed in **Settings > Keyboard**: to one combination, or to several separated by a comma. `Ctrl+K Ctrl+S` (`Cmd+K Cmd+S` on macOS) lists them in the app, with the fixed ones too.

## Focus and panels

| Do | macOS | Windows and Linux | Setting |
|---|---|---|---|
| Cycle focus | `F6` | `F6` | `keyboard.cycleFocus` |
| Cycle focus backward | `Shift+F6` | `Shift+F6` | `keyboard.cycleFocusBack` |
| Focus sidebar | `Cmd+0` | `Ctrl+0` | `keyboard.focusSidebar` |
| Focus editor | `Cmd+1` | `Ctrl+1` | `keyboard.focusEditor` |
| Toggle bottom panel | `Cmd+J` | `Ctrl+J` | `keyboard.togglePanel` |
| Zen Mode | `Cmd+K Z` | `Ctrl+K Z` | `keyboard.zenMode` |
| Hide Sidebars and Panel | none | none | `keyboard.hideSidebarsPanel` |
| Toggle Problems | `Cmd+Shift+M` | `Ctrl+Shift+M` | `keyboard.toggleProblems` |
| Cycle side panels | `Ctrl+Q` | `Ctrl+Q` | `keyboard.cycleSideTab` |
| Open Connections | `Cmd+Shift+C` | `Ctrl+Shift+C` | `keyboard.tabConnections` |
| Open Objects | `Cmd+Shift+D` | `Ctrl+Shift+D` | `keyboard.tabSchema` |
| Open Extensions | `Cmd+Shift+X` | `Ctrl+Shift+X` | `keyboard.tabExtensions` |
| Open Properties | `Cmd+Shift+Y` | `Ctrl+Shift+Y` | `keyboard.tabOutline` |
| Open Documentation | none | none | `keyboard.tabDocs` |
| Open Explorer | `Cmd+Shift+E` | `Ctrl+Shift+E` | `keyboard.tabFiles` |

## Terminal

| Do | macOS | Windows and Linux | Setting |
|---|---|---|---|
| Split terminal | `Cmd+\` | `Ctrl+Shift+5` | `keyboard.terminalSplit` |
| Focus previous terminal in the tab | `Alt+Cmd+Left` or `Alt+Cmd+Up` | `Alt+Left` or `Alt+Up` | `keyboard.terminalFocusPrevious` |
| Focus next terminal in the tab | `Alt+Cmd+Right` or `Alt+Cmd+Down` | `Alt+Right` or `Alt+Down` | `keyboard.terminalFocusNext` |
| Resize terminal left | `Ctrl+Cmd+Left` | none (Linux `Ctrl+Shift+Left`) | `keyboard.terminalResizeLeft` |
| Resize terminal right | `Ctrl+Cmd+Right` | none (Linux `Ctrl+Shift+Right`) | `keyboard.terminalResizeRight` |
| Resize terminal up | `Ctrl+Cmd+Up` | none | `keyboard.terminalResizeUp` |
| Resize terminal down | `Ctrl+Cmd+Down` | none | `keyboard.terminalResizeDown` |

## Search

| Do | macOS | Windows and Linux | Setting |
|---|---|---|---|
| Search in Files | `Cmd+Shift+F` | `Ctrl+Shift+F` | `keyboard.tabSearch` |
| Replace in Files | `Cmd+Shift+H` | `Ctrl+Shift+H` | `keyboard.searchReplace` |
| Go to next search result | `F4` | `F4` | `keyboard.searchNext` |
| Go to previous search result | `Shift+F4` | `Shift+F4` | `keyboard.searchPrev` |

## Navigation

| Do | macOS | Windows and Linux | Setting |
|---|---|---|---|
| Go to Tab or File | `Cmd+P` | `Ctrl+P` | `keyboard.quickOpen` |
| Go to Object | `Cmd+Shift+O` | `Ctrl+Shift+O` | `keyboard.goToObject` |
| Show Link Preview | `Cmd+K Cmd+I` | `Ctrl+K Ctrl+I` | `keyboard.linkPreview` |
| Go Back | `Ctrl+-` | `Alt+Left` or `Ctrl+Alt+-` | `keyboard.navigateBack` |
| Go Forward | `Ctrl+Shift+-` | `Alt+Right` or `Ctrl+Shift+-` | `keyboard.navigateForward` |
| Back (an extension or a result document) | `Alt+Cmd+-` | `Alt+-` | `keyboard.actionBack` |
| Forward (an extension or a result document) | `Alt+Shift+Cmd+-` | `Alt+Shift+-` | `keyboard.actionForward` |

## Tabs

| Do | macOS | Windows and Linux | Setting |
|---|---|---|---|
| New script | `Cmd+N` | `Ctrl+N` | `keyboard.newTab` |
| Save all | `Cmd+Alt+S` | `Ctrl+K S` | `keyboard.saveAll` |
| Close tab | `Cmd+W` or `Ctrl+F4` | `Ctrl+W` or `Ctrl+F4` | `keyboard.closeTab` |
| Next tab | `Ctrl+Tab` or `Ctrl+PageDown` | `Ctrl+Tab` or `Ctrl+PageDown` | `keyboard.nextTab` |
| Previous tab | `Ctrl+Shift+Tab` or `Ctrl+PageUp` | `Ctrl+Shift+Tab` or `Ctrl+PageUp` | `keyboard.prevTab` |

## Editor

| Do | macOS | Windows and Linux | Setting |
|---|---|---|---|
| Toggle word wrap | `Alt+Z` | `Alt+Z` | `keyboard.toggleWordWrap` |
| Toggle inlay hints | `Alt+I` | `Alt+I` | `keyboard.toggleInlayHints` |

## Results grid

| Do | macOS | Windows and Linux | Setting |
|---|---|---|---|
| Edit Row | `Enter` or `F2` | `Enter` or `F2` | `keyboard.gridEditRow` |
| Delete Row | `Cmd+Backspace` or `Delete` | `Delete` | `keyboard.gridDeleteRow` |
| Set NULL | `Alt+Cmd+N` | `Ctrl+Alt+N` | `keyboard.gridSetNull` |
| New Row | `Alt+N` | `Alt+N` | `keyboard.gridNewRow` |

## Trees

| Do | macOS | Windows and Linux | Setting |
|---|---|---|---|
| Rename | `F2` | `F2` | `keyboard.renameRow` |

## Window

| Do | macOS | Windows and Linux | Setting |
|---|---|---|---|
| Open Settings | `Cmd+,` | `Ctrl+,` | `keyboard.openSettings` |
| Show Console | `Cmd+Shift+U` or `Ctrl+K Ctrl+H` | `Ctrl+Shift+U` or `Ctrl+K Ctrl+H` | `keyboard.showLog` |
| Keyboard Shortcuts | `Cmd+K Cmd+S` | `Ctrl+K Ctrl+S` | `keyboard.shortcutsCheatsheet` |
| Color theme | `Cmd+K Cmd+T` | `Ctrl+K Ctrl+T` | `keyboard.colorTheme` |
| Zoom in | `Cmd+=` or `Cmd+Shift+=` | `Ctrl+=` or `Ctrl+Shift+=` | `keyboard.zoomIn` |
| Zoom out | `Cmd+-` | `Ctrl+-` | `keyboard.zoomOut` |
| Reset zoom | `Cmd+Numpad0` | `Ctrl+Numpad0` | `keyboard.zoomReset` |
