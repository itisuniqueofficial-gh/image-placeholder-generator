# Contributing

Thanks for your interest in contributing to Image Placeholder Generator.

## Development setup

```bash
git clone https://github.com/itisuniqueofficial-gh/image-placeholder-generator.git
cd image-placeholder-generator
npm install
npm run dev
```

## Before opening a pull request

- Run `npm run check`
- Run `npm test`
- Keep changes focused and documented
- Update docs/README when API or behavior changes
- Do not commit secrets or credentials

## Guidelines

- Preserve backward-compatible URL behavior when possible
- Validate and escape all untrusted input
- Keep the Worker fast and dependency-light
- Add tests for bugs and new features

## Reporting issues

Please include:
- the request URL
- expected behavior
- actual behavior
- environment (browser/runtime) if relevant
