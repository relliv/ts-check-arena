# vite

> **`tsc-rs@0.9.1+fast`** is **4.9×** faster than `tsgo@7.1.2`: 1.56 s for one pass over 11 configs. 18 of 18 checkers report exactly the reference's diagnostics.

| | |
|---|---|
| **Machine** | INTEL(R) XEON(R) PLATINUM 8573C, 4 cores, 16 GiB |
| **System** | Ubuntu 24.04.5 LTS (7.0.0-1020-azure), Node v26.13.1, CI runner `ubuntu-24.04` |
| **When** | 2026-12-28 20:14 UTC, 12 min |
| **Method** | median of 5 rounds after one warm-up; checker order rotated every round |
| **Configs** | 11 checked, 0 through a shadow config, 0 rejected |
| **Reference** | `tsgo@7.1.2` |
| **Run** | `2026-12-28-2014-intel-r-xeon-r-platinum-8573c-linux-vite` |

## Speed, as shipped

One pass checks every config once, one after another. Wall and CPU time are summed over the pass; peak memory is the largest single config.

| Checker | Wall | Range | vs reference | CPU | Peak |
|---|--:|--:|--:|--:|--:|
| `tsc-rs@0.9.1+fast` | **1.56 s** | 1.53 to 1.62 | 4.9× | 3.09 s | 182 MiB |
| `tsc-rs@0.9.1` | **1.58 s** | 1.56 to 1.61 | 4.8× | 3.11 s | 182 MiB |
| `bun@1.5.0` | **2.74 s** | 2.72 to 2.76 | 2.8× | 6.60 s | 197 MiB |
| `tsrs@7.1.0+fast` | **2.79 s** | 2.75 to 2.84 | 2.7× | 5.17 s | 269 MiB |
| `tsrs@7.1.0` | **2.94 s** | 2.92 to 2.97 | 2.6× | 4.96 s | 271 MiB |
| `tsrs@0.18.0` | **3.38 s** | 3.35 to 3.40 | 2.3× | 6.19 s | 324 MiB |
| `tsrs@0.20.1+fast` | **3.41 s** | 3.36 to 3.45 | 2.2× | 6.36 s | 306 MiB |
| `tsrs@0.20.1` | **3.63 s** | 3.60 to 3.82 | 2.1× | 5.91 s | 320 MiB |
| `bun@1.4.3` | **4.48 s** | 4.37 to 4.55 | 1.7× | 9.86 s | 218 MiB |
| `tsc-rs@0.8.0` | **4.77 s** | 4.71 to 4.90 | 1.6× | 8.35 s | 616 MiB |
| `tsc-rs@0.7.0` | **4.88 s** | 4.74 to 4.90 | 1.6× | 8.43 s | 614 MiB |
| `tsc-ts@0.1.5` | **5.58 s** | 5.50 to 5.72 | 1.4× | 10.96 s | 383 MiB |
| `tsc-ts@0.2.0` | **6.96 s** | 6.83 to 7.05 | 1.1× | 11.74 s | 548 MiB |
| `tsgo@7.1.2` | **7.63 s** | 7.45 to 7.65 | 1.0× | 16.81 s | 540 MiB |
| `tsc-ts@0.0.5` | **8.08 s** | 7.90 to 8.15 | 0.9× | 16.10 s | 714 MiB |
| `tsgo@7.1.0-beta` | **10.33 s** | 10.10 to 10.56 | 0.7× | 22.25 s | 685 MiB |
| `tsgo@7.0.2` | **13.84 s** | 13.45 to 14.36 | 0.6× | 29.43 s | 970 MiB |
| `tsc@6.0.3` | **38.45 s** | 1 round, baseline | 0.2× | 73.26 s | 964 MiB |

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
| tsgo@7.1.2 | typescript@7.1.2 | 4 | Version 7.1.2 | f76823e3c40a8aa7 |
| bun@1.4.3 | bun@1.4.3 | per-core | 1.4.3 | 7ce7d6b654eddeec |
| bun@1.5.0 | bun@1.5.0 | per-core | 1.5.0 | 323303f7f3d43ff4 |
| tsc@6.0.3 | typescript@6.0.3 | 1 | Version 6.0.3 | 2cffde0b8c6760df |
| tsc-rs@0.7.0 | tsc-rs@0.7.0 | 4 | Version 7.1.0-dev | fb9223ad1f59392c |
| tsc-rs@0.8.0 | tsc-rs@0.8.0 | 4 | Version 7.1.0-dev | c2d321fe13ff304e |
| tsc-rs@0.9.1 | tsc-rs@0.9.1 | 4 | Version 7.2.0-dev.20261208.1 | a818015734399018 |
| tsc-rs@0.9.1+fast | tsc-rs@0.9.1 with `--fast` | set by the mode | Version 7.2.0-dev.20261208.1 | a818015734399018 |
| tsc-ts@0.0.5 | tsc-ts@0.0.5 | per-core | Version 7.0.2 | d7e50e89d0adcf0a |
| tsc-ts@0.1.5 | tsc-ts@0.1.5 | per-core | Version 7.1.0-beta | 40164176127376f1 |
| tsc-ts@0.2.0 | tsc-ts@0.2.0 | per-core | Version 7.1.0-beta | 84698a603f2f847b |
| tsgo@7.0.2 | typescript@7.0.2 | 4 | Version 7.0.2 | 4f2de67828640175 |
| tsgo@7.1.0-beta | typescript@7.1.0-beta | 4 | Version 7.1.0-beta | a183b1956edbe7e7 |
| tsrs@0.18.0-ts7.1.0-dev.20260929 | tsrs@0.18.0-ts7.1.0-dev.20260929 | per-core | Version 7.1.0-dev.20260930.4 (tsrs 0.18.0-ts7.1.0-dev.20260929, microsoft/TypeScript@b85298b6a81f) | d0bd720c20e99007 |
| tsrs@0.20.1-ts7.1.0-beta | tsrs@0.20.1-ts7.1.0-beta | 4 | Version 7.1.0-beta (tsrs 0.20.1-ts7.1.0-beta, microsoft/TypeScript@3e9236361fa9) | 0ce4f6cb4e95b24f |
| tsrs@0.20.1-ts7.1.0-beta+fast | tsrs@0.20.1-ts7.1.0-beta with `--fast` | set by the mode | Version 7.1.0-beta (tsrs 0.20.1-ts7.1.0-beta, microsoft/TypeScript@3e9236361fa9) | 0ce4f6cb4e95b24f |
| tsrs@7.1.0 | tsrs@7.1.0 | 4 | Version 7.1.2 (tsrs 7.1.0, microsoft/TypeScript@715a8bf8d11b) | 1c410c255c06c56b |
| tsrs@7.1.0+fast | tsrs@7.1.0 with `--fast` | set by the mode | Version 7.1.2 (tsrs 7.1.0, microsoft/TypeScript@715a8bf8d11b) | 1c410c255c06c56b |

## Conditions

- load average 2.21 on 4 cores
- busy process: node-MainThread at 62.1% CPU
- busy process: node-MainThread at 135% CPU
