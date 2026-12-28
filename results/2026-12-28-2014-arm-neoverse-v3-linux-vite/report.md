# vite

> **`tsc-rs@0.9.1`** is **4.7×** faster than `tsgo@7.1.2`: 1.05 s for one pass over 11 configs. 18 of 18 checkers report exactly the reference's diagnostics.

| | |
|---|---|
| **Machine** | ARM Neoverse-V3, 4 cores, 16 GiB |
| **System** | Ubuntu 24.04.5 LTS (7.0.0-1020-azure), Node v26.15.0, CI runner `ubuntu-24.04-arm` |
| **When** | 2026-12-28 20:14 UTC, 8 min |
| **Method** | median of 5 rounds after one warm-up; checker order rotated every round |
| **Configs** | 11 checked, 0 through a shadow config, 0 rejected |
| **Reference** | `tsgo@7.1.2` |
| **Run** | `2026-12-28-2014-arm-neoverse-v3-linux-vite` |

## Speed, as shipped

One pass checks every config once, one after another. Wall and CPU time are summed over the pass; peak memory is the largest single config.

| Checker | Wall | Range | vs reference | CPU | Peak |
|---|--:|--:|--:|--:|--:|
| `tsc-rs@0.9.1` | **1.05 s** | 1.03 to 1.07 | 4.7× | 1.84 s | 182 MiB |
| `tsc-rs@0.9.1+fast` | **1.05 s** | 1.03 to 1.12 | 4.6× | 1.83 s | 182 MiB |
| `bun@1.5.0` | **1.70 s** | 1.70 to 1.72 | 2.9× | 3.64 s | 199 MiB |
| `tsrs@7.1.0+fast` | **1.73 s** | 1.71 to 1.76 | 2.8× | 2.77 s | 274 MiB |
| `tsrs@7.1.0` | **1.91 s** | 1.90 to 1.96 | 2.5× | 2.78 s | 276 MiB |
| `tsrs@0.18.0` | **2.02 s** | 1.99 to 2.07 | 2.4× | 3.20 s | 331 MiB |
| `tsrs@0.20.1+fast` | **2.04 s** | 2.01 to 2.07 | 2.4× | 3.23 s | 309 MiB |
| `tsrs@0.20.1` | **2.31 s** | 2.26 to 2.33 | 2.1× | 3.29 s | 326 MiB |
| `bun@1.4.3` | **2.71 s** | 2.70 to 2.78 | 1.8× | 5.27 s | 226 MiB |
| `tsc-rs@0.7.0` | **2.84 s** | 2.80 to 3.02 | 1.7× | 4.40 s | 644 MiB |
| `tsc-rs@0.8.0` | **2.87 s** | 2.82 to 3.00 | 1.7× | 4.42 s | 646 MiB |
| `tsc-ts@0.1.5` | **3.54 s** | 3.48 to 3.60 | 1.4× | 6.09 s | 382 MiB |
| `tsc-ts@0.2.0` | **4.50 s** | 4.46 to 4.71 | 1.1× | 6.84 s | 546 MiB |
| `tsgo@7.1.2` | **4.87 s** | 4.80 to 4.92 | 1.0× | 9.85 s | 523 MiB |
| `tsc-ts@0.0.5` | **5.17 s** | 5.13 to 5.24 | 0.9× | 8.94 s | 697 MiB |
| `tsgo@7.1.0-beta` | **7.05 s** | 6.80 to 7.17 | 0.7× | 13.35 s | 685 MiB |
| `tsgo@7.0.2` | **9.44 s** | 9.36 to 9.71 | 0.5× | 17.57 s | 951 MiB |
| `tsc@6.0.3` | **27.58 s** | 1 round, baseline | 0.2× | 50.22 s | 962 MiB |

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
| tsgo@7.1.2 | typescript@7.1.2 | 4 | Version 7.1.2 | 0adaee78a80a9821 |
| bun@1.4.3 | bun@1.4.3 | per-core | 1.4.3 | 029ece746ac9f970 |
| bun@1.5.0 | bun@1.5.0 | per-core | 1.5.0 | 7f88e16aa5cf5a68 |
| tsc@6.0.3 | typescript@6.0.3 | 1 | Version 6.0.3 | 2cffde0b8c6760df |
| tsc-rs@0.7.0 | tsc-rs@0.7.0 | 4 | Version 7.1.0-dev | 28955d010d30dc96 |
| tsc-rs@0.8.0 | tsc-rs@0.8.0 | 4 | Version 7.1.0-dev | b28e4f0596403f4d |
| tsc-rs@0.9.1 | tsc-rs@0.9.1 | 4 | Version 7.2.0-dev.20261208.1 | 364b50007ddc57b0 |
| tsc-rs@0.9.1+fast | tsc-rs@0.9.1 with `--fast` | set by the mode | Version 7.2.0-dev.20261208.1 | 364b50007ddc57b0 |
| tsc-ts@0.0.5 | tsc-ts@0.0.5 | per-core | Version 7.0.2 | 9f9f7f370529577a |
| tsc-ts@0.1.5 | tsc-ts@0.1.5 | per-core | Version 7.1.0-beta | d737d5d36f5b6ed9 |
| tsc-ts@0.2.0 | tsc-ts@0.2.0 | per-core | Version 7.1.0-beta | 3c944e99f689475c |
| tsgo@7.0.2 | typescript@7.0.2 | 4 | Version 7.0.2 | f86e8070c267b12d |
| tsgo@7.1.0-beta | typescript@7.1.0-beta | 4 | Version 7.1.0-beta | a13ba35a75869bc2 |
| tsrs@0.18.0-ts7.1.0-dev.20260929 | tsrs@0.18.0-ts7.1.0-dev.20260929 | per-core | Version 7.1.0-dev.20260930.4 (tsrs 0.18.0-ts7.1.0-dev.20260929, microsoft/TypeScript@b85298b6a81f) | 0999c116eb963bd7 |
| tsrs@0.20.1-ts7.1.0-beta | tsrs@0.20.1-ts7.1.0-beta | 4 | Version 7.1.0-beta (tsrs 0.20.1-ts7.1.0-beta, microsoft/TypeScript@3e9236361fa9) | c35b772b949a6f2c |
| tsrs@0.20.1-ts7.1.0-beta+fast | tsrs@0.20.1-ts7.1.0-beta with `--fast` | set by the mode | Version 7.1.0-beta (tsrs 0.20.1-ts7.1.0-beta, microsoft/TypeScript@3e9236361fa9) | c35b772b949a6f2c |
| tsrs@7.1.0 | tsrs@7.1.0 | 4 | Version 7.1.2 (tsrs 7.1.0, microsoft/TypeScript@715a8bf8d11b) | 223ab7e84f92e118 |
| tsrs@7.1.0+fast | tsrs@7.1.0 with `--fast` | set by the mode | Version 7.1.2 (tsrs 7.1.0, microsoft/TypeScript@715a8bf8d11b) | 223ab7e84f92e118 |

## Conditions

- busy process: node-MainThread at 60.4% CPU
- busy process: node-MainThread at 116% CPU
