---
outline: [2, 3]
title: "Install"
description: "Install PlumeSQL on macOS, Windows or Linux, get past the Windows warning, add the plumesql command and keep the app up to date."
---

# Install

PlumeSQL is a desktop app for macOS, Windows and Linux. Downloads for every platform are at [plumesql.com](https://plumesql.com/#download).

| System | Download | Note |
|---|---|---|
| macOS | `.dmg` | Apple Silicon only |
| Windows | `.exe` or `.msi` | 64-bit Intel and AMD |
| Linux | `.AppImage`, `.deb` or `.rpm` | 64-bit Intel and AMD, needs WebKitGTK 4.1 |

There are no builds for Intel Macs, or for Windows and Linux on ARM.

You do not need an account, and you do not need PostgreSQL on your computer. PlumeSQL connects to any server from version 13. See [PostgreSQL versions](../reference/postgresql-versions).

## macOS

1. Open the `.dmg` file.
2. Drag PlumeSQL to **Applications**.
3. Open it from there.

The app is signed and notarized by Apple, so macOS does not stop it.

## Windows

1. Run the `.exe` or the `.msi`. Either one is enough.
2. If Windows SmartScreen stops it, choose **More info**, then **Run anyway**.

::: info Why the warning
The Windows installer is not signed yet. SmartScreen warns about programs without a signature that it does not know. Download the installer only from plumesql.com or from the [releases on GitHub](https://github.com/hercstack/plumesql/releases).
:::

## Linux

### AppImage

Make the file executable and run it:

```bash
chmod +x PlumeSQL*.AppImage
./PlumeSQL*.AppImage
```

The first run registers the app with your desktop, so your file manager can open a folder with it.

### deb and rpm

Install the downloaded file with your package manager:

```bash
sudo apt install ./PlumeSQL*.deb    # Debian, Ubuntu
sudo dnf install ./PlumeSQL*.rpm    # Fedora
```

The app draws its window with WebKitGTK 4.1. If the window does not open, check that your distribution's package for it is installed.

Copying a password from PlumeSQL needs `wl-clipboard`, `xclip` or `xsel`.

## The plumesql command

You can also start PlumeSQL from a terminal, in the folder you are in:

```bash
plumesql .
```

The installed app adds the command itself when it first starts, and says so in the **Console**. Open a new terminal to use it.

If the command is not there, open **Help > System**, go to **Integration** and choose **Add the plumesql command**. PlumeSQL shows you what it will change and asks first. It needs no password. With the AppImage, put the file on your `PATH` yourself, under the name `plumesql`.

Everything the command takes is in [Command Line](./command-line).

## Client tools

Some features run PostgreSQL's own programs: `psql`, `pg_dump`, `pg_restore`. PlumeSQL finds the ones you have. The **System** page lists them and helps you install the ones you miss. See [System](./system#client-tools).

Writing and running SQL, results, objects and diagrams do not need them.

## Updates

PlumeSQL looks for a new version when it starts. You can also ask with **Check for Updates…**. It is in the **PlumeSQL** menu on macOS and Linux, and in **Help** on Windows.

- On macOS, Windows and with the AppImage, choose **Download Update**, then **Restart to Update**. If you do not restart, the update is installed when you close PlumeSQL. PlumeSQL checks the signature of every update before it installs it.
- A `.deb` or `.rpm` install is not updated in place. PlumeSQL opens the download page, and you install the new package.

After an update PlumeSQL shows the release notes once.

### Settings

| Setting | Default | What it does |
|---|---|---|
| [`update.checkOnStartup`](../reference/settings/application#update-checkonstartup) | `on` | Looks for a new version when PlumeSQL starts |
| [`update.showReleaseNotes`](../reference/settings/application#update-showreleasenotes) | `on` | Shows the release notes after an update |

## Related

- [Quick Start](./quick-start) - the first ten minutes
- [Command Line](./command-line) - every flag of `plumesql`
- [System](./system) - client tools, storage, integration with the file manager
- [FAQ](./faq) - install warnings and other questions
