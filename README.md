# Spells

A desktop spellbook for exploring spells and casting history throughout the Harry Potter books. Dive into data and statistics on spell useage. Select a wizard to see their spells and where they appear.

Built with Go, Wails 3, React, TypeScript, and SQLite.

## Requirements

- Go 1.26+
- Node.js and npm
- [Wails 3](https://v3.wails.io/) CLI and platform dependencies

## Development

```sh
wails3 dev
```

## Build

```sh
wails3 build
```

Build output is saved to `bin/`.

The SQLite database is created and migrated automatically in your user configuration directory (`~/Library/Application Support/spells/spells.db` on macOS).
