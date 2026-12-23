# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [3.0.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@2.0.9...@zendeskgarden/container-combobox@3.0.0) (2026-12-22)

### Features

- add React 19 to the `react` and `react-dom` peer dependency ranges ([#751](https://github.com/zendeskgarden/react-containers/pull/751)) ([e9eb3cd](https://github.com/zendeskgarden/react-containers/commit/e9eb3cdc2e4dd3377c8b1426cfa5594a275e4bad))
- update the TypeScript types for `triggerRef`, `inputRef` and `listboxRef` so you can forward these refs to JSX elements in React 16 through 19 ([#752](https://github.com/zendeskgarden/react-containers/pull/752)) ([46c8ccc](https://github.com/zendeskgarden/react-containers/commit/46c8ccc922b6ae7c7d3f02ab740cbdf1fedec23a))

### BREAKING CHANGES

- Removed `ComboboxContainer.propTypes` and runtime prop validation. You can remove `prop-types` if you installed it only to satisfy this package’s peer dependency.
- Removed `ComboboxContainer.defaultProps`. The default prop values are unchanged.

## [2.0.9](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@2.0.8...@zendeskgarden/container-combobox@2.0.9) (2026-07-22)

### Bug Fixes

- **combobox:** don't auto-activate first option while editing autocomplete ([#737](https://github.com/zendeskgarden/react-containers/issues/737)) ([4757716](https://github.com/zendeskgarden/react-containers/commit/4757716971ccc6325d8b75d871ce9eda322216a8))

## [2.0.8](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@2.0.7...@zendeskgarden/container-combobox@2.0.8) (2025-12-15)

**Note:** Version bump only for package @zendeskgarden/container-combobox

## [2.0.7](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@2.0.6...@zendeskgarden/container-combobox@2.0.7) (2025-12-02)

**Note:** Version bump only for package @zendeskgarden/container-combobox

## [2.0.6](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@2.0.5...@zendeskgarden/container-combobox@2.0.6) (2025-08-05)

**Note:** Version bump only for package @zendeskgarden/container-combobox

## [2.0.5](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@2.0.4...@zendeskgarden/container-combobox@2.0.5) (2025-07-09)

### Bug Fixes

- **combobox:** cache management for option values and labels ([#698](https://github.com/zendeskgarden/react-containers/issues/698)) ([d595d7e](https://github.com/zendeskgarden/react-containers/commit/d595d7e7b3c956075687ca6dac9264eb3f1915f1))

## [2.0.4](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@2.0.3...@zendeskgarden/container-combobox@2.0.4) (2024-09-25)

**Note:** Version bump only for package @zendeskgarden/container-combobox

## [2.0.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@2.0.2...@zendeskgarden/container-combobox@2.0.3) (2024-08-23)

### Bug Fixes

- React peer dependency ranges ([#656](https://github.com/zendeskgarden/react-containers/issues/656)) ([be95225](https://github.com/zendeskgarden/react-containers/commit/be95225f3c988183944d8b0395c578dd4396ba62))

## [2.0.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@2.0.1...@zendeskgarden/container-combobox@2.0.2) (2024-08-12)

### Bug Fixes

- **deps:** update dependency downshift to v9 ([#655](https://github.com/zendeskgarden/react-containers/issues/655)) ([9234716](https://github.com/zendeskgarden/react-containers/commit/9234716faaf4f5d195e2a4561145d389947af377))

## [2.0.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@2.0.0...@zendeskgarden/container-combobox@2.0.1) (2024-07-01)

**Note:** Version bump only for package @zendeskgarden/container-combobox

# [2.0.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.1.4...@zendeskgarden/container-combobox@2.0.0) (2024-04-02)

- feat(combobox)!: prefer strings as option values (#637) ([2de1b9b](https://github.com/zendeskgarden/react-containers/commit/2de1b9b22c210c290d3fe9135c6131d8547fa9ce)), closes [#637](https://github.com/zendeskgarden/react-containers/issues/637)

### BREAKING CHANGES

- - Removes `object` from `string | object` option value type on `useCombobox`.

## [1.1.4](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.1.3...@zendeskgarden/container-combobox@1.1.4) (2024-03-05)

### Bug Fixes

- **combobox:** keep local `inputValue` state in sync with Downshift ([#628](https://github.com/zendeskgarden/react-containers/issues/628)) ([a41b48d](https://github.com/zendeskgarden/react-containers/commit/a41b48d2516a947988c3115b44e368acb3626490))

## [1.1.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.1.2...@zendeskgarden/container-combobox@1.1.3) (2024-02-08)

### Bug Fixes

- **combobox:** workaround Downshift cursor bug ([#625](https://github.com/zendeskgarden/react-containers/issues/625)) ([8e9c494](https://github.com/zendeskgarden/react-containers/commit/8e9c49430e3dc00cdb752fa9bfae287fc1503b1c))

## [1.1.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.1.1...@zendeskgarden/container-combobox@1.1.2) (2024-01-26)

**Note:** Version bump only for package @zendeskgarden/container-combobox

## [1.1.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.1.0...@zendeskgarden/container-combobox@1.1.1) (2024-01-26)

**Note:** Version bump only for package @zendeskgarden/container-combobox

# [1.1.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.13...@zendeskgarden/container-combobox@1.1.0) (2024-01-23)

### Features

- **combobox:** add support for `hidden` options ([#621](https://github.com/zendeskgarden/react-containers/issues/621)) ([c30e9a8](https://github.com/zendeskgarden/react-containers/commit/c30e9a872496b2c203c1f8b0a325389346b090a9))

## [1.0.13](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.12...@zendeskgarden/container-combobox@1.0.13) (2023-10-02)

**Note:** Version bump only for package @zendeskgarden/container-combobox

## [1.0.12](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.11...@zendeskgarden/container-combobox@1.0.12) (2023-09-28)

### Bug Fixes

- **deps:** update non-major package dependencies ([#590](https://github.com/zendeskgarden/react-containers/issues/590)) ([80c4e81](https://github.com/zendeskgarden/react-containers/commit/80c4e8131ec657b38d3e8932aa688fcd141e8cb8))

## [1.0.11](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.10...@zendeskgarden/container-combobox@1.0.11) (2023-09-21)

### Bug Fixes

- **combobox:** handle IME via controlled input `onChange` override ([#588](https://github.com/zendeskgarden/react-containers/issues/588)) ([569e785](https://github.com/zendeskgarden/react-containers/commit/569e7859cdbb22e62f53a65b4796812336c0ab94))

## [1.0.10](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.9...@zendeskgarden/container-combobox@1.0.10) (2023-09-05)

### Bug Fixes

- **combobox:** stable ID regression ([#585](https://github.com/zendeskgarden/react-containers/issues/585)) ([78f1aa2](https://github.com/zendeskgarden/react-containers/commit/78f1aa22dbc617d2525ccc2bc66b3fc8f81ddaa9))

## [1.0.9](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.8...@zendeskgarden/container-combobox@1.0.9) (2023-08-29)

### Bug Fixes

- **combobox:** stabilize ID usage ([#580](https://github.com/zendeskgarden/react-containers/issues/580)) ([01a9d63](https://github.com/zendeskgarden/react-containers/commit/01a9d63a943c88f7a3bf8c948580b8813f4fe8e8))

## [1.0.8](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.7...@zendeskgarden/container-combobox@1.0.8) (2023-08-24)

### Bug Fixes

- **combobox:** stabilize ID prefix ([#579](https://github.com/zendeskgarden/react-containers/issues/579)) ([fc9f2e3](https://github.com/zendeskgarden/react-containers/commit/fc9f2e3e894cb2930027b12b6db82fb91161ac69))

## [1.0.7](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.6...@zendeskgarden/container-combobox@1.0.7) (2023-08-23)

**Note:** Version bump only for package @zendeskgarden/container-combobox

## [1.0.6](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.5...@zendeskgarden/container-combobox@1.0.6) (2023-08-17)

### Bug Fixes

- **deps:** update dependency downshift to v8 ([#565](https://github.com/zendeskgarden/react-containers/issues/565)) ([2ae2248](https://github.com/zendeskgarden/react-containers/commit/2ae224897cf76c9dda3b2931787d06ea140a2159))

## [1.0.5](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.4...@zendeskgarden/container-combobox@1.0.5) (2023-07-28)

### Bug Fixes

- **combobox:** remove problematic tag focus handling ([#571](https://github.com/zendeskgarden/react-containers/issues/571)) ([3fc868f](https://github.com/zendeskgarden/react-containers/commit/3fc868fee9c577fc91ac092cc1f2d35bb905d7d6))
- **deps:** update non-major package dependencies ([#556](https://github.com/zendeskgarden/react-containers/issues/556)) ([6831969](https://github.com/zendeskgarden/react-containers/commit/6831969ebb4390546f0159c5803121d711ef91bd))

## [1.0.4](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.3...@zendeskgarden/container-combobox@1.0.4) (2023-07-21)

**Note:** Version bump only for package @zendeskgarden/container-combobox

## [1.0.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.2...@zendeskgarden/container-combobox@1.0.3) (2023-07-18)

### Bug Fixes

- **combobox:** handle select-only collapse listbox on space/enter ([#552](https://github.com/zendeskgarden/react-containers/issues/552)) ([4ff0afc](https://github.com/zendeskgarden/react-containers/commit/4ff0afc75792985a34e0e5934e82f85a5592ddb1))

## [1.0.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.1...@zendeskgarden/container-combobox@1.0.2) (2023-07-13)

### Bug Fixes

- **combobox:** prevent multiselectable from retaining focus on tag removal ([#551](https://github.com/zendeskgarden/react-containers/issues/551)) ([c6709d0](https://github.com/zendeskgarden/react-containers/commit/c6709d0c185865bea38470a78e893c71bec356c4))

## [1.0.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@1.0.0...@zendeskgarden/container-combobox@1.0.1) (2023-07-12)

### Bug Fixes

- **combobox:** prevent page scroll on input focus ([#550](https://github.com/zendeskgarden/react-containers/issues/550)) ([156052e](https://github.com/zendeskgarden/react-containers/commit/156052e5aa5518a9fd038fbda6cd0b2b9e2d0af0))

# [1.0.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@0.3.4...@zendeskgarden/container-combobox@1.0.0) (2023-06-12)

**Note:** Version bump only for package @zendeskgarden/container-combobox

## [0.3.4](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@0.3.3...@zendeskgarden/container-combobox@0.3.4) (2023-06-12)

### Bug Fixes

- **combobox:** update yarn lock file ([#546](https://github.com/zendeskgarden/react-containers/issues/546)) ([4c58d20](https://github.com/zendeskgarden/react-containers/commit/4c58d20e92e261c3fc7b91e0f2e238c5d4841f11))
- **deps:** update non-major package dependencies ([#543](https://github.com/zendeskgarden/react-containers/issues/543)) ([08856fc](https://github.com/zendeskgarden/react-containers/commit/08856fca9b08f7434b91bf1b95b4d2fff497d75f))

## [0.3.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@0.3.2...@zendeskgarden/container-combobox@0.3.3) (2023-05-30)

### Bug Fixes

- **combobox:** handle controlled actions ([#541](https://github.com/zendeskgarden/react-containers/issues/541)) ([f9aad41](https://github.com/zendeskgarden/react-containers/commit/f9aad41b685da55529d92fb295b231d4eb516d1b))

## [0.3.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@0.3.1...@zendeskgarden/container-combobox@0.3.2) (2023-05-15)

### Bug Fixes

- **combobox:** prevent Downshift from overriding controlled `activeIndex` ([#540](https://github.com/zendeskgarden/react-containers/issues/540)) ([8894421](https://github.com/zendeskgarden/react-containers/commit/8894421a62f9a2b7d1b26b75c7ddafd3553b0ab2))

## [0.3.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@0.3.0...@zendeskgarden/container-combobox@0.3.1) (2023-05-09)

### Bug Fixes

- **combobox:** ensure listbox collapse on non-editable combobox blur ([#539](https://github.com/zendeskgarden/react-containers/issues/539)) ([1884fd0](https://github.com/zendeskgarden/react-containers/commit/1884fd0588b58cebb13ef1cd1c877b1a6cc3b5d6))

# [0.3.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@0.2.0...@zendeskgarden/container-combobox@0.3.0) (2023-04-25)

**Note:** Version bump only for package @zendeskgarden/container-combobox

# [0.2.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@0.1.1...@zendeskgarden/container-combobox@0.2.0) (2023-04-19)

**Note:** Version bump only for package @zendeskgarden/container-combobox

## [0.1.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-combobox@0.1.0...@zendeskgarden/container-combobox@0.1.1) (2023-04-19)

### Bug Fixes

- **deps:** update non-major package dependencies ([#528](https://github.com/zendeskgarden/react-containers/issues/528)) ([5df36aa](https://github.com/zendeskgarden/react-containers/commit/5df36aa7c5e78dc0da79a95416e915cc8e1348da))

# 0.1.0 (2023-03-20)

### Features

- new combobox hook and container ([#523](https://github.com/zendeskgarden/react-containers/issues/523)) ([86e3598](https://github.com/zendeskgarden/react-containers/commit/86e35981c717118514fd6bdf4627d8d42e1b155e))
