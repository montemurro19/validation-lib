# Contributing

## Local workflow

```sh
npm install
npm run check
```

## Release checklist

1. Update `CHANGELOG.md`.
2. Confirm `package.json` has the intended `name`, `version`, `author` and repository metadata.
3. Run `npm run pack:check`.
4. Publish with `npm publish` or `npm publish --access public` for scoped public packages.
