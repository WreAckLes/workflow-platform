# Contributing

## Workflow

- Describe the behavior and scope in an issue or pull request.
- Use a focused branch and pull request instead of pushing unreviewed changes to `main`.
- Keep client and API changes explicit: they are separate in the current architecture. Update documentation if you add an integration or change an API contract.

## Local checks

```sh
npm install
npm run build
python -m pip install -r requirements.txt
python -m compileall -q api
```

There are no behavioral test suites currently configured. Do not describe build or compile checks as tests, and report unverified behavior plainly.

## Security and dependencies

Do not commit credentials or personal data. Review any new API, persistence, authentication, or dependency proposal for security and privacy implications before implementation.
