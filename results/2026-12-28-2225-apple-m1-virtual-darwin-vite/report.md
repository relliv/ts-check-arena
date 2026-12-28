# vite

> **`tsc-rs@0.9.1`** is **4.3×** faster than `tsgo@7.1.2`: 1.77 s for one pass over 11 configs. 18 of 18 checkers report exactly the reference's diagnostics.

| | |
|---|---|
| **Machine** | Apple M1 (Virtual), 3 cores, 7 GiB |
| **System** | macOS 15.8.3 (24H241), Node v26.15.1, CI runner `macos-15` |
| **When** | 2026-12-28 22:25 UTC, 15 min |
| **Method** | median of 5 rounds after one warm-up; checker order rotated every round |
| **Configs** | 11 checked, 0 through a shadow config, 0 rejected |
| **Reference** | `tsgo@7.1.2` |
| **Run** | `2026-12-28-2225-apple-m1-virtual-darwin-vite` |

## Speed, as shipped

One pass checks every config once, one after another. Wall and CPU time are summed over the pass; peak memory is the largest single config.

| Checker | Wall | Range | vs reference | CPU | Peak |
|---|--:|--:|--:|--:|--:|
| `tsc-rs@0.9.1` | **1.77 s** | 1.59 to 2.78 | 4.3× | 3.05 s | 170 MiB |
| `tsc-rs@0.9.1+fast` | **1.97 s** | 1.61 to 2.33 | 3.8× | 3.46 s | 170 MiB |
| `bun@1.5.0` | **2.29 s** | 2.17 to 2.88 | 3.3× | 4.75 s | 185 MiB |
| `tsrs@7.1.0+fast` | **2.75 s** | 2.36 to 4.05 | 2.8× | 4.64 s | 259 MiB |
| `tsrs@7.1.0` | **2.99 s** | 2.76 to 4.45 | 2.5× | 4.37 s | 260 MiB |
| `tsrs@0.18.0` | **3.06 s** | 2.67 to 4.61 | 2.5× | 4.97 s | 315 MiB |
| `tsrs@0.20.1+fast` | **3.18 s** | 2.89 to 4.57 | 2.4× | 5.14 s | 294 MiB |
| `tsrs@0.20.1` | **3.38 s** | 3.18 to 8.21 | 2.2× | 5.11 s | 309 MiB |
| `bun@1.4.3` | **4.36 s** | 3.67 to 5.70 | 1.7× | 7.62 s | 258 MiB |
| `tsc-rs@0.7.0` | **5.21 s** | 4.41 to 6.60 | 1.5× | 7.96 s | 603 MiB |
| `tsc-rs@0.8.0` | **5.69 s** | 4.43 to 8.46 | 1.3× | 8.74 s | 604 MiB |
| `tsgo@7.1.2` | **7.56 s** | 6.95 to 10.12 | 1.0× | 14.12 s | 529 MiB |
| `tsc-ts@0.1.5` | **7.86 s** | 6.03 to 16.01 | 1.0× | 12.55 s | 512 MiB |
| `tsc-ts@0.2.0` | **9.50 s** | 7.34 to 14.17 | 0.8× | 12.85 s | 544 MiB |
| `tsc-ts@0.0.5` | **9.60 s** | 7.58 to 12.18 | 0.8× | 15.43 s | 699 MiB |
| `tsgo@7.1.0-beta` | **10.34 s** | 9.95 to 16.28 | 0.7× | 18.57 s | 695 MiB |
| `tsgo@7.0.2` | **18.17 s** | 14.85 to 24.44 | 0.4× | 30.15 s | 950 MiB |
| `tsc@6.0.3` | **54.87 s** | 1 round, baseline | 0.1× | 86.85 s | 966 MiB |

A baseline is timed in fewer rounds, without a warm-up of its own: it places the other checkers, and is not compared closely.

## Diagnostics

Each checker's output on every config, compared with `tsgo@7.1.2`.

| Checker | Result | Identical | Same after normalizing | Differs | Failed | Extra | Missing |
|---|---|--:|--:|--:|--:|--:|--:|
| `tsgo@7.1.2` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `bun@1.4.3` | ✅ same errors | 0 | 11 | 0 | 0 | 0 | 0 |
| `bun@1.5.0` | ✅ same errors | 0 | 11 | 0 | 0 | 0 | 0 |
| `tsc@6.0.3` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsc-rs@0.7.0` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsc-rs@0.8.0` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsc-rs@0.9.1` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsc-rs@0.9.1+fast` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsc-ts@0.0.5` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsc-ts@0.1.5` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsc-ts@0.2.0` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsgo@7.0.2` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsgo@7.1.0-beta` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsrs@0.18.0` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsrs@0.20.1` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsrs@0.20.1+fast` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsrs@7.1.0` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsrs@7.1.0+fast` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |

Extra: diagnostics only that checker reported. Missing: diagnostics only the reference reported. The full output of every differing config is in parity/.

## Checkers

| Checker | Package | Default threads | Version output | Binary sha256 |
|---|---|---|---|---|
| tsgo@7.1.2 | typescript@7.1.2 | 4 | Version 7.1.2 | e3da09cd5f0df936 |
| bun@1.4.3 | bun@1.4.3 | per-core | 1.4.3 | 28c7dd0a06916aba |
| bun@1.5.0 | bun@1.5.0 | per-core | 1.5.0 | 1a41a4c12c8d5ea9 |
| tsc@6.0.3 | typescript@6.0.3 | 1 | Version 6.0.3 | 2cffde0b8c6760df |
| tsc-rs@0.7.0 | tsc-rs@0.7.0 | 4 | Version 7.1.0-dev | 23dd7b5cf77478cd |
| tsc-rs@0.8.0 | tsc-rs@0.8.0 | 4 | Version 7.1.0-dev | a339af800cf53321 |
| tsc-rs@0.9.1 | tsc-rs@0.9.1 | 4 | Version 7.2.0-dev.20261208.1 | 3b1ca6423ce945ec |
| tsc-rs@0.9.1+fast | tsc-rs@0.9.1 with `--fast` | set by the mode | Version 7.2.0-dev.20261208.1 | 3b1ca6423ce945ec |
| tsc-ts@0.0.5 | tsc-ts@0.0.5 | per-core | Version 7.0.2 | dc23e6e23c7a418f |
| tsc-ts@0.1.5 | tsc-ts@0.1.5 | per-core | Version 7.1.0-beta | b51b03262349c0ec |
| tsc-ts@0.2.0 | tsc-ts@0.2.0 | per-core | Version 7.1.0-beta | 6fc4140672602854 |
| tsgo@7.0.2 | typescript@7.0.2 | 4 | Version 7.0.2 | a82f731365ad69d5 |
| tsgo@7.1.0-beta | typescript@7.1.0-beta | 4 | Version 7.1.0-beta | 29f5eb8daa5c8cf6 |
| tsrs@0.18.0-ts7.1.0-dev.20260929 | tsrs@0.18.0-ts7.1.0-dev.20260929 | per-core | Version 7.1.0-dev.20260930.4 (tsrs 0.18.0-ts7.1.0-dev.20260929, microsoft/TypeScript@b85298b6a81f) | b3f1c65d555aa0db |
| tsrs@0.20.1-ts7.1.0-beta | tsrs@0.20.1-ts7.1.0-beta | 4 | Version 7.1.0-beta (tsrs 0.20.1-ts7.1.0-beta, microsoft/TypeScript@3e9236361fa9) | 5c1f6789358b9947 |
| tsrs@0.20.1-ts7.1.0-beta+fast | tsrs@0.20.1-ts7.1.0-beta with `--fast` | set by the mode | Version 7.1.0-beta (tsrs 0.20.1-ts7.1.0-beta, microsoft/TypeScript@3e9236361fa9) | 5c1f6789358b9947 |
| tsrs@7.1.0 | tsrs@7.1.0 | 4 | Version 7.1.2 (tsrs 7.1.0, microsoft/TypeScript@715a8bf8d11b) | 1c40c5826eb6cc71 |
| tsrs@7.1.0+fast | tsrs@7.1.0 with `--fast` | set by the mode | Version 7.1.2 (tsrs 7.1.0, microsoft/TypeScript@715a8bf8d11b) | 1c40c5826eb6cc71 |

## Conditions

- load average 42.57 on 3 cores
- busy process: trustd at 26.7% CPU
