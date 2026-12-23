# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [3.0.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@2.2.2...@zendeskgarden/container-tooltip@3.0.0) (2026-12-22)

### Features

- add React 19 to the `react` and `react-dom` peer dependency ranges ([#751](https://github.com/zendeskgarden/react-containers/pull/751)) ([e9eb3cd](https://github.com/zendeskgarden/react-containers/commit/e9eb3cdc2e4dd3377c8b1426cfa5594a275e4bad))
- update the TypeScript types for `triggerRef` so you can forward the ref to JSX elements in React 16 through 19 ([#752](https://github.com/zendeskgarden/react-containers/pull/752)) ([46c8ccc](https://github.com/zendeskgarden/react-containers/commit/46c8ccc922b6ae7c7d3f02ab740cbdf1fedec23a))

### BREAKING CHANGES

- Removed `TooltipContainer.propTypes` and runtime prop validation. You can remove `prop-types` if you installed it only to satisfy this package’s peer dependency.
- Removed `TooltipContainer.defaultProps`. The default prop values are unchanged.

## [2.2.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@2.2.1...@zendeskgarden/container-tooltip@2.2.2) (2026-01-12)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [2.2.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@2.2.0...@zendeskgarden/container-tooltip@2.2.1) (2026-01-12)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

# [2.2.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@2.1.4...@zendeskgarden/container-tooltip@2.2.0) (2025-12-23)

### Features

- **tooltip:** add `isLabel` prop ([#718](https://github.com/zendeskgarden/react-containers/issues/718)) ([2446aaf](https://github.com/zendeskgarden/react-containers/commit/2446aaf0e3c65411d0b52dfb878f59e3eeb6ff1b))

## [2.1.4](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@2.1.3...@zendeskgarden/container-tooltip@2.1.4) (2025-12-18)

### Bug Fixes

- **tooltip:** only open on explicit focus ([#715](https://github.com/zendeskgarden/react-containers/issues/715)) ([13e1cc2](https://github.com/zendeskgarden/react-containers/commit/13e1cc203916f244e83eb223be40a05a66a49b0f))

## [2.1.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@2.1.2...@zendeskgarden/container-tooltip@2.1.3) (2025-12-15)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [2.1.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@2.1.1...@zendeskgarden/container-tooltip@2.1.2) (2025-12-02)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [2.1.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@2.1.0...@zendeskgarden/container-tooltip@2.1.1) (2025-10-20)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

# [2.1.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@2.0.1...@zendeskgarden/container-tooltip@2.1.0) (2025-08-05)

### Features

- **container-tooltip:** suppress tooltip when trigger has aria-expanded=“true” ([#700](https://github.com/zendeskgarden/react-containers/issues/700)) ([ef03b49](https://github.com/zendeskgarden/react-containers/commit/ef03b491a23c8590006abd4773d2acd31799a45f))

## [2.0.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@2.0.0...@zendeskgarden/container-tooltip@2.0.1) (2025-07-31)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

# [2.0.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.20...@zendeskgarden/container-tooltip@2.0.0) (2025-06-05)

- feat(tooltip)!: prevent a tooltip from interfering with a trigger's expanded popup (#697) ([fe28c98](https://github.com/zendeskgarden/react-containers/commit/fe28c98479fd98042aed7279c8d4e5ab2fb17f1e)), closes [#697](https://github.com/zendeskgarden/react-containers/issues/697)

### BREAKING CHANGES

- a `triggerRef` parameter is now required by `useTooltip({ triggerRef })` and used to observe updates to the trigger's `aria-expanded` state

## [1.0.20](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.19...@zendeskgarden/container-tooltip@1.0.20) (2024-09-25)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.19](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.18...@zendeskgarden/container-tooltip@1.0.19) (2024-08-23)

### Bug Fixes

- React peer dependency ranges ([#656](https://github.com/zendeskgarden/react-containers/issues/656)) ([be95225](https://github.com/zendeskgarden/react-containers/commit/be95225f3c988183944d8b0395c578dd4396ba62))

## [1.0.18](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.17...@zendeskgarden/container-tooltip@1.0.18) (2024-08-12)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.17](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.16...@zendeskgarden/container-tooltip@1.0.17) (2024-07-01)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.16](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.15...@zendeskgarden/container-tooltip@1.0.16) (2024-01-26)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.15](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.14...@zendeskgarden/container-tooltip@1.0.15) (2024-01-26)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.14](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.13...@zendeskgarden/container-tooltip@1.0.14) (2024-01-26)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.13](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.12...@zendeskgarden/container-tooltip@1.0.13) (2024-01-23)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.12](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.11...@zendeskgarden/container-tooltip@1.0.12) (2023-10-02)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.11](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.10...@zendeskgarden/container-tooltip@1.0.11) (2023-09-28)

### Bug Fixes

- **deps:** update non-major package dependencies ([#590](https://github.com/zendeskgarden/react-containers/issues/590)) ([80c4e81](https://github.com/zendeskgarden/react-containers/commit/80c4e8131ec657b38d3e8932aa688fcd141e8cb8))

## [1.0.10](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.9...@zendeskgarden/container-tooltip@1.0.10) (2023-08-24)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.9](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.8...@zendeskgarden/container-tooltip@1.0.9) (2023-08-23)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.8](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.7...@zendeskgarden/container-tooltip@1.0.8) (2023-07-28)

### Bug Fixes

- **deps:** update non-major package dependencies ([#556](https://github.com/zendeskgarden/react-containers/issues/556)) ([6831969](https://github.com/zendeskgarden/react-containers/commit/6831969ebb4390546f0159c5803121d711ef91bd))

## [1.0.7](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.6...@zendeskgarden/container-tooltip@1.0.7) (2023-07-21)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.6](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.5...@zendeskgarden/container-tooltip@1.0.6) (2023-06-12)

### Bug Fixes

- **deps:** update non-major package dependencies ([#543](https://github.com/zendeskgarden/react-containers/issues/543)) ([08856fc](https://github.com/zendeskgarden/react-containers/commit/08856fca9b08f7434b91bf1b95b4d2fff497d75f))

## [1.0.5](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.4...@zendeskgarden/container-tooltip@1.0.5) (2023-04-19)

### Bug Fixes

- **deps:** update non-major package dependencies ([#528](https://github.com/zendeskgarden/react-containers/issues/528)) ([5df36aa](https://github.com/zendeskgarden/react-containers/commit/5df36aa7c5e78dc0da79a95416e915cc8e1348da))

## [1.0.4](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.3...@zendeskgarden/container-tooltip@1.0.4) (2023-03-17)

### Bug Fixes

- update size snapshots ([#524](https://github.com/zendeskgarden/react-containers/issues/524)) ([67c3f83](https://github.com/zendeskgarden/react-containers/commit/67c3f83a41f89ec3a6dfde986c85405b893f7b74))

## [1.0.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.2...@zendeskgarden/container-tooltip@1.0.3) (2023-03-17)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.1...@zendeskgarden/container-tooltip@1.0.2) (2023-02-17)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [1.0.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@1.0.0...@zendeskgarden/container-tooltip@1.0.1) (2022-10-10)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

# [1.0.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.17...@zendeskgarden/container-tooltip@1.0.0) (2022-06-17)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.17](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.16...@zendeskgarden/container-tooltip@0.5.17) (2022-03-31)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.16](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.15...@zendeskgarden/container-tooltip@0.5.16) (2022-02-28)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.15](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.14...@zendeskgarden/container-tooltip@0.5.15) (2021-11-30)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.14](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.13...@zendeskgarden/container-tooltip@0.5.14) (2021-11-08)

### Bug Fixes

- package lock files out of sync ([#396](https://github.com/zendeskgarden/react-containers/issues/396)) ([db47ef7](https://github.com/zendeskgarden/react-containers/commit/db47ef7e099977a015b8d545bff8be74efc027be))

## [0.5.13](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.12...@zendeskgarden/container-tooltip@0.5.13) (2021-09-27)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.12](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.11...@zendeskgarden/container-tooltip@0.5.12) (2021-09-13)

### Bug Fixes

- **tooltip:** persist timeout ids ([#375](https://github.com/zendeskgarden/react-containers/issues/375)) ([148e6be](https://github.com/zendeskgarden/react-containers/commit/148e6bed99dd7a9a05d6c4a95273bc765951a643))

## [0.5.11](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.10...@zendeskgarden/container-tooltip@0.5.11) (2021-09-03)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.10](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.9...@zendeskgarden/container-tooltip@0.5.10) (2021-09-02)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.9](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.8...@zendeskgarden/container-tooltip@0.5.9) (2021-08-16)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.8](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.7...@zendeskgarden/container-tooltip@0.5.8) (2021-02-25)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.7](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.6...@zendeskgarden/container-tooltip@0.5.7) (2021-01-15)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.6](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.5...@zendeskgarden/container-tooltip@0.5.6) (2020-10-23)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.5](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.4...@zendeskgarden/container-tooltip@0.5.5) (2020-06-10)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.4](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.3...@zendeskgarden/container-tooltip@0.5.4) (2020-04-06)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.2...@zendeskgarden/container-tooltip@0.5.3) (2020-03-23)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.5.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.1...@zendeskgarden/container-tooltip@0.5.2) (2020-02-20)

### Bug Fixes

- **build:** improve bundle size with @babel/runtime ([#162](https://github.com/zendeskgarden/react-containers/issues/162)) ([506504c](https://github.com/zendeskgarden/react-containers/commit/506504c840795f34e420b016b94cef10440a30cb))

## [0.5.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.5.0...@zendeskgarden/container-tooltip@0.5.1) (2020-02-14)

### Bug Fixes

- **build:** apply babel to all bundles ([#160](https://github.com/zendeskgarden/react-containers/issues/160)) ([826735b](https://github.com/zendeskgarden/react-containers/commit/826735bba881d5247b423ffb61cf9643c6599d16))

# [0.5.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.4.0...@zendeskgarden/container-tooltip@0.5.0) (2020-02-12)

### Features

- **build:** introduce rollup for CJS and ES module bundles ([#158](https://github.com/zendeskgarden/react-containers/issues/158)) ([58313d4](https://github.com/zendeskgarden/react-containers/commit/58313d486e3bfa023e2c9d090149d7ec358d0cd0))

# [0.4.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.3.0...@zendeskgarden/container-tooltip@0.4.0) (2020-01-15)

### Features

- move ID utilities to react-uid ([#142](https://github.com/zendeskgarden/react-containers/issues/142)) ([9f30572](https://github.com/zendeskgarden/react-containers/commit/9f3057202c94ca497b11b6f05ef649c87d5a5716))

# [0.3.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.2.7...@zendeskgarden/container-tooltip@0.3.0) (2019-11-05)

### Features

- **tooltip:** migrate tooltip package to TypeScript ([#124](https://github.com/zendeskgarden/react-containers/issues/124)) ([c1892b4](https://github.com/zendeskgarden/react-containers/commit/c1892b4a87008e07f5d2728ecada12e8de22f272))

## [0.2.7](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.2.6...@zendeskgarden/container-tooltip@0.2.7) (2019-11-04)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.2.6](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.2.5...@zendeskgarden/container-tooltip@0.2.6) (2019-09-25)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.2.5](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.2.4...@zendeskgarden/container-tooltip@0.2.5) (2019-09-19)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.2.4](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.2.3...@zendeskgarden/container-tooltip@0.2.4) (2019-09-13)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.2.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.2.2...@zendeskgarden/container-tooltip@0.2.3) (2019-09-05)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

## [0.2.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.2.1...@zendeskgarden/container-tooltip@0.2.2) (2019-08-02)

### Bug Fixes

- **tooltip:** don't pass in a ref as it's not actually needed ([#82](https://github.com/zendeskgarden/react-containers/issues/82)) ([75c77bc](https://github.com/zendeskgarden/react-containers/commit/75c77bc))

## [0.2.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.2.0...@zendeskgarden/container-tooltip@0.2.1) (2019-07-25)

**Note:** Version bump only for package @zendeskgarden/container-tooltip

# [0.2.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-tooltip@0.1.0...@zendeskgarden/container-tooltip@0.2.0) (2019-05-06)

### Features

- **utilities:** add new `@zendesgarden/container-utilities` package ([#30](https://github.com/zendeskgarden/react-containers/issues/30)) ([fa901cc](https://github.com/zendeskgarden/react-containers/commit/fa901cc))

# 0.1.0 (2019-05-01)

### Features

- **tooltip:** Introduce useTooltip and TooltipContainer ([#25](https://github.com/zendeskgarden/react-containers/issues/25)) ([7d77638](https://github.com/zendeskgarden/react-containers/commit/7d77638))
