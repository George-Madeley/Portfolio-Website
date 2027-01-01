# Security Policy

## Supported versions

Only the latest [release](https://github.com/George-Madeley/Portfolio-Website/releases), which is the version live at [george-madeley-portfolio.co.uk](https://george-madeley-portfolio.co.uk), receives security fixes.

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Report it privately with [GitHub's vulnerability reporting form](https://github.com/George-Madeley/Portfolio-Website/security/advisories/new), and include:

- what the problem is and what an attacker could do with it
- the page, file or dependency affected
- steps to reproduce it, or a proof of concept

This is a personal project maintained by one person, so responses are best effort. You will be told whether the report is accepted, and when a fix is released. Please allow time for the fix before sharing details publicly.

## Dependencies

[Dependabot](.github/dependabot.yml) checks npm packages and GitHub Actions weekly. It also opens pull requests for dependencies with known vulnerabilities as they are disclosed. Every pull request must pass linting and a production build before it is merged.

To check for known vulnerabilities locally:

```sh
yarn npm audit --all --recursive
```
