# Changelog

## Unreleased

- Linux: zbus 5.19.1, which fixes RUSTSEC-2026-0724 (another program on the same computer could cut VARden off from the desktop message bus).
- Other small dependency updates.

## 0.1.3 (2026-12-23)

- Dependencies updated, including Tauri 2.13.1 and serde_json 1.0.157 (fixes RUSTSEC-2026-0649 and RUSTSEC-2026-0650).

## 0.1.2 (2026-12-05)

- **Import:** unticking variables in the import list could be undone silently when the window regained focus, so they were imported anyway. The selection now stays as you left it.
- **Import:** on macOS and Linux, a multi-line value can't go into a startup file; such rows are now marked and left out (or imported as Temporary) instead of failing the whole import.
- **Odd names:** Windows allows names like `MY-VAR`. They can now be edited, renamed to a proper name, and deleted together with other variables; VARden still never creates one.
- **Keychain:** profile secrets are read from the system password store once per run instead of on every refresh, so macOS asks for keychain access at most once.
- **Uninstall:** ticking *Delete the application data* also removes the profile secrets VARden kept in Windows Credential Manager.
- Dependencies updated, including Tauri 2.13 and notify 9.

## 0.1.1 (2026-10-29)

Security and reliability fixes. Updating is recommended.

- **`.env` export:** values containing a backtick could run a command when the exported file was sourced by a shell (`set -a; . ./.env`). Backticks are now escaped.
- **Terminal sync:** variables with names shells can't set (such as `ProgramFiles(x86)` or `MY-VAR`) could break the sync script for every variable. They are now left out and reported.
- **File writes:** the problem report can only be saved as a `.txt` or `.log` file, and exports only as `.env` files.
- **Path checks:** Git Bash style paths like `/usr/bin` on Windows are no longer flagged as missing.
- **PATH editor:** a drive root (`C:\`) is no longer treated as the same entry as `C:`.
- Smaller fixes: PowerShell quote handling in hand-edited profiles, the move from older app folders, and fewer background threads during bursts of saves on Windows.

## 0.1.0 (2026-10-28)

First release.
