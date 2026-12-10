## [3.0.2](https://github.com/CoCreateJS/firestore/compare/v3.0.1...v3.0.2) (2026-12-10)


### Bug Fixes

* update CoCreate dependency ranges ([721c99e](https://github.com/CoCreateJS/firestore/commit/721c99e562066a5a3bc2c847ca004cbe5bcb9154))

## [3.0.1](https://github.com/CoCreateJS/firestore/compare/v3.0.0...v3.0.1) (2026-12-10)


### Bug Fixes

* update dependencies and release automation ([1cb4323](https://github.com/CoCreateJS/firestore/commit/1cb4323882922e6bd7a2b62017ad06105bce677a))

# [3.0.0](https://github.com/CoCreateJS/firestore/compare/v2.0.2...v3.0.0) (2026-12-04)


* feat!: use camelCase identity fields ([819bd98](https://github.com/CoCreateJS/firestore/commit/819bd9866e2fe02c85b6a3d7d772ea8f21f92d97))


### Bug Fixes

* standardize execute database payloads ([00cc2f3](https://github.com/CoCreateJS/firestore/commit/00cc2f31a886f32b51aba418577e2667c88b80bb))
* update server dependencies and database behavior ([33d4de9](https://github.com/CoCreateJS/firestore/commit/33d4de96582f4067a19fba1297b76f907f79ac43))


### BREAKING CHANGES

* Replace organization_id and user_id contracts with organizationId and userId.

## [2.0.2](https://github.com/CoCreateJS/firestore/compare/v2.0.1...v2.0.2) (2026-11-07)


### Bug Fixes

* bump CoCreate dependency versions ([6843b74](https://github.com/CoCreateJS/firestore/commit/6843b743884d39d7f1bf73931de71cfb1266712b))

## [2.0.1](https://github.com/CoCreateJS/firestore/compare/v2.0.0...v2.0.1) (2026-11-05)


### Bug Fixes

* upgrade CoCreate dependencies to v2 ([86df74d](https://github.com/CoCreateJS/firestore/commit/86df74d51b9106bcba69c5ab6314f72a64be0aa0))

# [2.0.0](https://github.com/CoCreateJS/firestore/compare/v1.3.1...v2.0.0) (2026-11-02)


### Bug Fixes

* add Deno specific entries to .gitignore ([25d49aa](https://github.com/CoCreateJS/firestore/commit/25d49aa2218dd969360d84989a0176e77e7552d0))
* bump [@cocreate](https://github.com/cocreate) dependencies ([fa61d30](https://github.com/CoCreateJS/firestore/commit/fa61d30ed0c947d604855e21bf32bc1c0f0ea3bd))
* bump versions ([ef97319](https://github.com/CoCreateJS/firestore/commit/ef973192044a68ff829598d24d52d7f68023c986))
* bump versions ([38b262a](https://github.com/CoCreateJS/firestore/commit/38b262ae67fe537a1b987c4b43118c86af4d3fe9))
* bumped dependencies ([b2c5f3c](https://github.com/CoCreateJS/firestore/commit/b2c5f3c25927e9ad3fa6801a26dd1e6701afa24b))
* remove trailing slash from node_modules entry in .gitignore ([193b551](https://github.com/CoCreateJS/firestore/commit/193b5517711c1d749d0b2848cf5574401dfbd526))
* remove unused error handling and worker thread logic from index.js ([b9e8047](https://github.com/CoCreateJS/firestore/commit/b9e80474e3eefb70c508f1814200a384614a24ae))
* replace legacy $filter field with filter ([fab42c6](https://github.com/CoCreateJS/firestore/commit/fab42c6fc3ef2a42b8e8ee00741640be1db0ea0b))
* update exports path for dist in package.json ([fa90597](https://github.com/CoCreateJS/firestore/commit/fa9059764fd36417b19af26e1f2dda5768db13d2))
* update git url ([e387d89](https://github.com/CoCreateJS/firestore/commit/e387d892efb931aba09b0291c08af6780842d156))
* update GitHub Actions to use latest versions and sync package.json description ([35811e0](https://github.com/CoCreateJS/firestore/commit/35811e0b895bfde63b177cfea3e456f8a0c00b6a))


### chore

* record package identity migration as breaking ([c9893b5](https://github.com/CoCreateJS/firestore/commit/c9893b5b5a58a458c5475a552c4e94235171f82e))


### Features

* add Firestore integration with array, database, and object operations ([dae22ff](https://github.com/CoCreateJS/firestore/commit/dae22fffccfd605f3624b5cb5ec2430283bfbbbf))
* aded dist ([c882da8](https://github.com/CoCreateJS/firestore/commit/c882da80f014ff0783bfef6145844390722a4957))
* bump all dependencies ([9ea8840](https://github.com/CoCreateJS/firestore/commit/9ea88400ae8ae8014df2eae871e23ee6fcf023ec))
* bumped all dependency versions ([9591480](https://github.com/CoCreateJS/firestore/commit/9591480209b10bc82c19a8c5d62c61b68fe165a9))
* dist build ([d4a46bf](https://github.com/CoCreateJS/firestore/commit/d4a46bffe04652f4b2c27f62975dc1b39b2d0b60))
* enhance package exports and add self-cleaning bundle plugin ([3cc2718](https://github.com/CoCreateJS/firestore/commit/3cc271815a7267f488be475d3428a855a2e42b96))
* integrate SelfCleaningBundlePlugin into webpack configuration and remove installer config ([be52747](https://github.com/CoCreateJS/firestore/commit/be52747a5f3a4af5442963d3861536db71f29cb8))
* update copyright year and enhance index.js with error handling and worker thread support; add webpack.config.js for bundling ([8b43f61](https://github.com/CoCreateJS/firestore/commit/8b43f61545eedbf6ee47bfbe943bbdd2bdc432c1))


### BREAKING CHANGES

* Consumers must install @cocreate/firestore and use the CoCreateJS repository identity; previous package and repository identities are no longer supported.

## [1.3.1](https://github.com/CoCreateJS/CoCreate-firestore/compare/v1.3.0...v1.3.1) (2026-07-19)


### Bug Fixes

* set default branch to main ([15e5fbe](https://github.com/CoCreateJS/CoCreate-firestore/commit/15e5fbebd5f997daf6b7c1b9ee3a9275f5f71d74))

# [1.3.0](https://github.com/CoCreateJS/CoCreate-firestore/compare/v1.2.0...v1.3.0) (2026-07-19)


### Features

* Revamp README.md to reflect Firestore integration and enhance documentation ([63573db](https://github.com/CoCreateJS/CoCreate-firestore/commit/63573db61f4744e7d2cd7f104a35de23ffd2534e))

# [1.2.0](https://github.com/CoCreateJS/CoCreate-firestore/compare/v1.1.0...v1.2.0) (2026-07-18)


### Features

* Update package.json description and keywords; refactor index.js to use ES modules ([1764e13](https://github.com/CoCreateJS/CoCreate-firestore/commit/1764e13f050671a8d2b55609bf118bcf9c510e17))

# [1.1.0](https://github.com/CoCreateJS/CoCreate-firestore/compare/v1.0.0...v1.1.0) (2026-07-18)


### Features

* Enhance Firestore client connection handling and normalize storage URL usage ([a97f76b](https://github.com/CoCreateJS/CoCreate-firestore/commit/a97f76b0dde45697e24875af2436e3b53c3b5b8f))

# 1.0.0 (2026-07-18)


### Features

* Initial Release ([e938318](https://github.com/CoCreateJS/CoCreate-firestore/commit/e93831814293c2446700b239d2dc7cf4562a161a))
