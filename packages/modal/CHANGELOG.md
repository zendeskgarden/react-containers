# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [3.0.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@2.0.0...@zendeskgarden/container-modal@3.0.0) (2026-12-23)

### Features

- add React 19 to the `react` and `react-dom` peer dependency ranges ([#751](https://github.com/zendeskgarden/react-containers/pull/751)) ([e9eb3cd](https://github.com/zendeskgarden/react-containers/commit/e9eb3cdc2e4dd3377c8b1426cfa5594a275e4bad))
- update the TypeScript types for `modalRef` so you can forward the ref to JSX elements in React 16 through 19 ([#752](https://github.com/zendeskgarden/react-containers/pull/752)) ([46c8ccc](https://github.com/zendeskgarden/react-containers/commit/46c8ccc922b6ae7c7d3f02ab740cbdf1fedec23a))

### BREAKING CHANGES

- Removed `ModalContainer.propTypes` and runtime prop validation. You can remove `prop-types` if you installed it only to satisfy this package’s peer dependency.
- Removed `ModalContainer.defaultProps`. The default prop values are unchanged.

# [2.0.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.24...@zendeskgarden/container-modal@2.0.0) (2026-04-28)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.24](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.23...@zendeskgarden/container-modal@1.0.24) (2025-12-22)

### Bug Fixes

- **modal:** prevent double `onClose` event on backdrop click ([#717](https://github.com/zendeskgarden/react-containers/issues/717)) ([3cabde1](https://github.com/zendeskgarden/react-containers/commit/3cabde19cefb98496b001ce5abbb86ce7ca96c44))

## [1.0.23](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.22...@zendeskgarden/container-modal@1.0.23) (2025-12-15)

### Bug Fixes

- **modal:** ensure interaction within modal does not invoke close on blur ([#714](https://github.com/zendeskgarden/react-containers/issues/714)) ([78fa92f](https://github.com/zendeskgarden/react-containers/commit/78fa92f01b6ec13db7813c863d43ed53e96dfd4f))

## [1.0.22](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.21...@zendeskgarden/container-modal@1.0.22) (2025-12-02)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.21](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.20...@zendeskgarden/container-modal@1.0.21) (2025-11-25)

### Bug Fixes

- **modal:** close on blur ([#704](https://github.com/zendeskgarden/react-containers/issues/704)) ([4a8506b](https://github.com/zendeskgarden/react-containers/commit/4a8506b8ed301dda0ed66cfb7d4217da36038a98))

## [1.0.20](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.19...@zendeskgarden/container-modal@1.0.20) (2025-08-05)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.19](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.18...@zendeskgarden/container-modal@1.0.19) (2024-09-25)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.18](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.17...@zendeskgarden/container-modal@1.0.18) (2024-08-23)

### Bug Fixes

- React peer dependency ranges ([#656](https://github.com/zendeskgarden/react-containers/issues/656)) ([be95225](https://github.com/zendeskgarden/react-containers/commit/be95225f3c988183944d8b0395c578dd4396ba62))

## [1.0.17](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.16...@zendeskgarden/container-modal@1.0.17) (2024-08-12)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.16](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.15...@zendeskgarden/container-modal@1.0.16) (2024-07-01)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.15](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.14...@zendeskgarden/container-modal@1.0.15) (2024-01-26)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.14](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.13...@zendeskgarden/container-modal@1.0.14) (2024-01-26)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.13](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.12...@zendeskgarden/container-modal@1.0.13) (2024-01-23)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.12](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.11...@zendeskgarden/container-modal@1.0.12) (2023-10-02)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.11](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.10...@zendeskgarden/container-modal@1.0.11) (2023-09-28)

### Bug Fixes

- **deps:** update non-major package dependencies ([#590](https://github.com/zendeskgarden/react-containers/issues/590)) ([80c4e81](https://github.com/zendeskgarden/react-containers/commit/80c4e8131ec657b38d3e8932aa688fcd141e8cb8))

## [1.0.10](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.9...@zendeskgarden/container-modal@1.0.10) (2023-08-24)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.9](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.8...@zendeskgarden/container-modal@1.0.9) (2023-08-23)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.8](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.7...@zendeskgarden/container-modal@1.0.8) (2023-07-28)

### Bug Fixes

- **deps:** update non-major package dependencies ([#556](https://github.com/zendeskgarden/react-containers/issues/556)) ([6831969](https://github.com/zendeskgarden/react-containers/commit/6831969ebb4390546f0159c5803121d711ef91bd))

## [1.0.7](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.6...@zendeskgarden/container-modal@1.0.7) (2023-07-21)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.6](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.5...@zendeskgarden/container-modal@1.0.6) (2023-06-12)

### Bug Fixes

- **deps:** update non-major package dependencies ([#543](https://github.com/zendeskgarden/react-containers/issues/543)) ([08856fc](https://github.com/zendeskgarden/react-containers/commit/08856fca9b08f7434b91bf1b95b4d2fff497d75f))

## [1.0.5](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.4...@zendeskgarden/container-modal@1.0.5) (2023-04-19)

### Bug Fixes

- **deps:** update non-major package dependencies ([#528](https://github.com/zendeskgarden/react-containers/issues/528)) ([5df36aa](https://github.com/zendeskgarden/react-containers/commit/5df36aa7c5e78dc0da79a95416e915cc8e1348da))

## [1.0.4](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.3...@zendeskgarden/container-modal@1.0.4) (2023-03-17)

### Bug Fixes

- update size snapshots ([#524](https://github.com/zendeskgarden/react-containers/issues/524)) ([67c3f83](https://github.com/zendeskgarden/react-containers/commit/67c3f83a41f89ec3a6dfde986c85405b893f7b74))

## [1.0.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.2...@zendeskgarden/container-modal@1.0.3) (2023-03-17)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.1...@zendeskgarden/container-modal@1.0.2) (2023-02-17)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [1.0.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@1.0.0...@zendeskgarden/container-modal@1.0.1) (2022-10-10)

**Note:** Version bump only for package @zendeskgarden/container-modal

# [1.0.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.15...@zendeskgarden/container-modal@1.0.0) (2022-06-17)

- fix!(breadcrumb,modal,pagination,selection,tabs,treeview): refactored interface types for enhanced accessibility (#461) ([93f7b43](https://github.com/zendeskgarden/react-containers/commit/93f7b43485d22f2e88bc604c528849ef0b7bb556)), closes [#461](https://github.com/zendeskgarden/react-containers/issues/461)

### BREAKING CHANGES

- - breadcrumb – `[options.getContainerProps]` requires `aria-label`

* modal – `[options.getCloseProps]` requires `aria-label`
* modal – rename `id` prop to `idPrefix` for consistency
* pagination – remove `IGetContainerProps` and `IGetPageProps` exports
* pagination – `[options.getPageProps]`, `[options.getPreviousPageProps]`, and `[options.getNextPageProps]` require `aria-label`
* pagination – `[options.getPageProps]` no longer accepts `page` or `current` props (previously used to format the `aria-label` which is now required from the consumer)
* selection – rename `UseSelectionReturnValue` -> `IUseSelectionReturnValue`
* selection – remove `IGetItemPropsOptions`, `IUseSelectionState`
* tabs – replace `vertical` prop with `orientation` for consistency
* treeview – `[options.getTreeProps]` requires `aria-label`
* utilities – remove `ContainerOrientation` (enum removed from treeview)

## [0.8.15](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.14...@zendeskgarden/container-modal@0.8.15) (2022-03-31)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.8.14](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.13...@zendeskgarden/container-modal@0.8.14) (2022-02-28)

### Bug Fixes

- **modals:** use synthetic types for close handler ([#425](https://github.com/zendeskgarden/react-containers/issues/425)) ([26942b5](https://github.com/zendeskgarden/react-containers/commit/26942b501193f441757d41c774420b712b3df878))

## [0.8.13](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.12...@zendeskgarden/container-modal@0.8.13) (2021-11-30)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.8.12](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.11...@zendeskgarden/container-modal@0.8.12) (2021-11-08)

### Bug Fixes

- package lock files out of sync ([#396](https://github.com/zendeskgarden/react-containers/issues/396)) ([db47ef7](https://github.com/zendeskgarden/react-containers/commit/db47ef7e099977a015b8d545bff8be74efc027be))

## [0.8.11](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.10...@zendeskgarden/container-modal@0.8.11) (2021-09-27)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.8.10](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.9...@zendeskgarden/container-modal@0.8.10) (2021-09-03)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.8.9](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.8...@zendeskgarden/container-modal@0.8.9) (2021-09-02)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.8.8](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.7...@zendeskgarden/container-modal@0.8.8) (2021-08-16)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.8.7](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.6...@zendeskgarden/container-modal@0.8.7) (2021-03-19)

### Bug Fixes

- **modals:** only close modal onmouseup for modal container ([#282](https://github.com/zendeskgarden/react-containers/issues/282)) ([8e1b94c](https://github.com/zendeskgarden/react-containers/commit/8e1b94c53f686bc75a3ca3156d6cdce6f5ac27eb))

## [0.8.6](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.5...@zendeskgarden/container-modal@0.8.6) (2021-02-25)

### Bug Fixes

- **modals:** ensure that modals do not close when click originates within modals ([#270](https://github.com/zendeskgarden/react-containers/issues/270)) ([190ee22](https://github.com/zendeskgarden/react-containers/commit/190ee2265c3b648dbe52c206764e7d3db2dcebb2))

## [0.8.5](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.4...@zendeskgarden/container-modal@0.8.5) (2021-01-15)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.8.4](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.3...@zendeskgarden/container-modal@0.8.4) (2020-10-23)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.8.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.2...@zendeskgarden/container-modal@0.8.3) (2020-06-10)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.8.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.1...@zendeskgarden/container-modal@0.8.2) (2020-04-06)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.8.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.8.0...@zendeskgarden/container-modal@0.8.1) (2020-03-23)

**Note:** Version bump only for package @zendeskgarden/container-modal

# [0.8.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.7.3...@zendeskgarden/container-modal@0.8.0) (2020-02-27)

### Features

- **modal:** allow optional restore focus ([#164](https://github.com/zendeskgarden/react-containers/issues/164)) ([119e1ec](https://github.com/zendeskgarden/react-containers/commit/119e1ec5a2b65e8efcd4d21f399514895b382593))

## [0.7.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.7.2...@zendeskgarden/container-modal@0.7.3) (2020-02-21)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.7.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.7.1...@zendeskgarden/container-modal@0.7.2) (2020-02-20)

### Bug Fixes

- **build:** improve bundle size with @babel/runtime ([#162](https://github.com/zendeskgarden/react-containers/issues/162)) ([506504c](https://github.com/zendeskgarden/react-containers/commit/506504c840795f34e420b016b94cef10440a30cb))

## [0.7.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.7.0...@zendeskgarden/container-modal@0.7.1) (2020-02-14)

### Bug Fixes

- **build:** apply babel to all bundles ([#160](https://github.com/zendeskgarden/react-containers/issues/160)) ([826735b](https://github.com/zendeskgarden/react-containers/commit/826735bba881d5247b423ffb61cf9643c6599d16))

# [0.7.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.6.0...@zendeskgarden/container-modal@0.7.0) (2020-02-12)

### Features

- **build:** introduce rollup for CJS and ES module bundles ([#158](https://github.com/zendeskgarden/react-containers/issues/158)) ([58313d4](https://github.com/zendeskgarden/react-containers/commit/58313d486e3bfa023e2c9d090149d7ec358d0cd0))

# [0.6.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.5.0...@zendeskgarden/container-modal@0.6.0) (2020-01-15)

### Features

- move ID utilities to react-uid ([#142](https://github.com/zendeskgarden/react-containers/issues/142)) ([9f30572](https://github.com/zendeskgarden/react-containers/commit/9f3057202c94ca497b11b6f05ef649c87d5a5716))

# [0.5.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.4.1...@zendeskgarden/container-modal@0.5.0) (2019-11-05)

### Features

- **tooltip:** migrate tooltip package to TypeScript ([#124](https://github.com/zendeskgarden/react-containers/issues/124)) ([c1892b4](https://github.com/zendeskgarden/react-containers/commit/c1892b4a87008e07f5d2728ecada12e8de22f272))

## [0.4.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.4.0...@zendeskgarden/container-modal@0.4.1) (2019-11-04)

**Note:** Version bump only for package @zendeskgarden/container-modal

# [0.4.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.3.6...@zendeskgarden/container-modal@0.4.0) (2019-10-23)

### Features

- **modal:** migrate useModal to TypeScript ([#118](https://github.com/zendeskgarden/react-containers/issues/118)) ([f98fb6b](https://github.com/zendeskgarden/react-containers/commit/f98fb6bc29add72af208a7c92c12a2832a94fc58))

## [0.3.6](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.3.5...@zendeskgarden/container-modal@0.3.6) (2019-10-22)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.3.5](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.3.4...@zendeskgarden/container-modal@0.3.5) (2019-10-16)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.3.4](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.3.3...@zendeskgarden/container-modal@0.3.4) (2019-10-15)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.3.3](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.3.2...@zendeskgarden/container-modal@0.3.3) (2019-09-25)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.3.2](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.3.1...@zendeskgarden/container-modal@0.3.2) (2019-09-19)

**Note:** Version bump only for package @zendeskgarden/container-modal

## [0.3.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.3.0...@zendeskgarden/container-modal@0.3.1) (2019-09-13)

**Note:** Version bump only for package @zendeskgarden/container-modal

# [0.3.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.2.1...@zendeskgarden/container-modal@0.3.0) (2019-09-05)

### Features

- **modal:** Support passing in focusOnMount and environment for the useModal hook ([#97](https://github.com/zendeskgarden/react-containers/issues/97)) ([b53d265](https://github.com/zendeskgarden/react-containers/commit/b53d265))

## [0.2.1](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.2.0...@zendeskgarden/container-modal@0.2.1) (2019-07-25)

**Note:** Version bump only for package @zendeskgarden/container-modal

# [0.2.0](https://github.com/zendeskgarden/react-containers/compare/@zendeskgarden/container-modal@0.1.0...@zendeskgarden/container-modal@0.2.0) (2019-05-06)

### Features

- **utilities:** add new `@zendesgarden/container-utilities` package ([#30](https://github.com/zendeskgarden/react-containers/issues/30)) ([fa901cc](https://github.com/zendeskgarden/react-containers/commit/fa901cc))

# 0.1.0 (2019-05-03)

### Features

- **modal:** Introduce useModal and ModalContainer ([#28](https://github.com/zendeskgarden/react-containers/issues/28)) ([399f992](https://github.com/zendeskgarden/react-containers/commit/399f992))
