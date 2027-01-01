import type { Options } from "semantic-release";

const config: Options = {
  branches: ["release", { name: "develop", prerelease: true }],
  plugins: [
    [
      "@semantic-release/commit-analyzer",
      {
        preset: "conventionalCommits",
        releaseRules: [
          // Must be listed, or the patch rules below override breaking changes
          { breaking: true, release: "major" },
          { type: "revert", release: "patch" },
          { type: "docs", release: "patch" },
          { type: "style", release: "patch" },
          { type: "chore", release: "patch" },
          { type: "refactor", release: "patch" },
          { type: "test", release: "patch" },
          { type: "build", release: "patch" },
          { type: "ci", release: "patch" },
        ],
        defaultReleaseType: "patch",
      },
    ],
    [
      "@semantic-release/release-notes-generator",
      {
        preset: "conventionalCommits",
        presetConfig: {
          types: [
            { type: "feat", section: "Features ✨" },
            { type: "fix", section: "Fixes 🐛" },
            { type: "perf", section: "Performance Improvements 🚀" },
            { type: "revert", section: "Reverts 🗑" },
            { type: "docs", section: "Documentation 📚", hidden: false },
            { type: "style", section: "Styles 💎", hidden: false },
            { type: "chore", section: "Chores ♻️", hidden: false },
            { type: "refactor", section: "Refactors 📦", hidden: false },
            { type: "test", section: "Tests 🚨", hidden: false },
            { type: "build", section: "Build 🛠", hidden: false },
            { type: "ci", section: "CI/CD ⚙️", hidden: false },
          ],
        },
      },
    ],
    [
      "@semantic-release/npm",
      {
        npmPublish: false,
      },
    ],
    "@semantic-release/changelog",
    [
      // Formats the generated changelog so it passes `yarn lint`
      "@semantic-release/exec",
      {
        prepareCmd: "yarn lint:fix",
      },
    ],
    [
      "@semantic-release/git",
      {
        assets: ["CHANGELOG.md", "package.json"],
        message:
          "chore(release): ${nextRelease.version}\n\n${nextRelease.notes}",
      },
    ],
    // The homepage reads its version from the latest GitHub release
    "@semantic-release/github",
  ],
};

export default config;
