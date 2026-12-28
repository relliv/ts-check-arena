# vite

> **`tsc-rs@0.9.1`** is **4.6×** faster than `tsgo@7.1.2`: 2.12 s for one pass over 11 configs. 17 of 17 checkers report exactly the reference's diagnostics.

| | |
|---|---|
| **Machine** | Intel(R) Xeon(R) 6973P-C, 4 cores, 16 GiB |
| **System** | Windows Server 2025 Datacenter (10.0.26100), Node v26.15.1, CI runner `windows-2025` |
| **When** | 2026-12-28 20:15 UTC, 25 min |
| **Method** | median of 5 rounds after one warm-up; checker order rotated every round |
| **Configs** | 11 checked, 0 through a shadow config, 0 rejected |
| **Reference** | `tsgo@7.1.2` |
| **Run** | `2026-12-28-2015-intel-r-xeon-r-6973p-c-win32-vite` |

## Speed, as shipped

One pass checks every config once, one after another. Wall and CPU time are summed over the pass; peak memory is the largest single config.

| Checker | Wall | Range | vs reference | CPU | Peak |
|---|--:|--:|--:|--:|--:|
| `tsc-rs@0.9.1` | **2.12 s** | 2.08 to 2.28 | 4.6× | 4.98 s | 170 MiB |
| `tsc-rs@0.9.1+fast` | **2.12 s** | 1.93 to 2.29 | 4.6× | 4.86 s | 170 MiB |
| `bun@1.5.0` | **3.31 s** | 2.76 to 3.34 | 2.9× | 7.97 s | 174 MiB |
| `tsrs@7.1.0+fast` | **4.19 s** | 3.72 to 4.44 | 2.3× | 8.27 s | 326 MiB |
| `tsrs@7.1.0` | **4.44 s** | 4.24 to 4.59 | 2.2× | 7.92 s | 327 MiB |
| `tsrs@0.20.1+fast` | **4.91 s** | 4.75 to 5.23 | 2.0× | 9.23 s | 364 MiB |
| `bun@1.4.3` | **5.07 s** | 4.55 to 5.32 | 1.9× | 11.23 s | 204 MiB |
| `tsrs@0.20.1` | **5.17 s** | 4.95 to 5.61 | 1.9× | 8.91 s | 382 MiB |
| `tsc-rs@0.8.0` | **7.33 s** | 6.69 to 7.63 | 1.3× | 13.48 s | 602 MiB |
| `tsc-rs@0.7.0` | **7.39 s** | 6.24 to 7.58 | 1.3× | 13.75 s | 601 MiB |
| `tsgo@7.1.2` | **9.74 s** | 8.97 to 10.09 | 1.0× | 20.09 s | 526 MiB |
| `tsc-ts@0.1.5` | **11.15 s** | 10.84 to 12.11 | 0.9× | 21.78 s | 579 MiB |
| `tsc-ts@0.2.0` | **11.54 s** | 11.40 to 12.47 | 0.8× | 20.02 s | 574 MiB |
| `tsgo@7.1.0-beta` | **12.67 s** | 12.14 to 13.83 | 0.8× | 25.56 s | 689 MiB |
| `tsc-ts@0.0.5` | **13.68 s** | 12.96 to 14.62 | 0.7× | 27.80 s | 754 MiB |
| `tsgo@7.0.2` | **18.00 s** | 17.24 to 19.14 | 0.5× | 35.28 s | 935 MiB |
| `tsc@6.0.3` | **43.52 s** | 1 round, baseline | 0.2× | 77.02 s | 944 MiB |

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
| `tsrs@0.20.1` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsrs@0.20.1+fast` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsrs@7.1.0` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsrs@7.1.0+fast` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |

Extra: diagnostics only that checker reported. Missing: diagnostics only the reference reported. The full output of every differing config is in parity/.

## Checkers

| Checker | Package | Default threads | Version output | Binary sha256 |
|---|---|---|---|---|
| tsgo@7.1.2 | typescript@7.1.2 | 4 | Version 7.1.2 | 5e5a2810d8a41632 |
| bun@1.4.3 | bun@1.4.3 | per-core | 1.4.3 | 095db4abae203d42 |
| bun@1.5.0 | bun@1.5.0 | per-core | 1.5.0 | 19c7f6a954e07af8 |
| tsc@6.0.3 | typescript@6.0.3 | 1 | Version 6.0.3 | 2cffde0b8c6760df |
| tsc-rs@0.7.0 | tsc-rs@0.7.0 | 4 | Version 7.1.0-dev | 19097a55fb2407bd |
| tsc-rs@0.8.0 | tsc-rs@0.8.0 | 4 | Version 7.1.0-dev | f4bbe99943b8a718 |
| tsc-rs@0.9.1 | tsc-rs@0.9.1 | 4 | Version 7.2.0-dev.20261208.1 | 1f43898c42a25769 |
| tsc-rs@0.9.1+fast | tsc-rs@0.9.1 with `--fast` | set by the mode | Version 7.2.0-dev.20261208.1 | 1f43898c42a25769 |
| tsc-ts@0.0.5 | tsc-ts@0.0.5 | per-core | Version 7.0.2 | fb3f0b0dd59ec179 |
| tsc-ts@0.1.5 | tsc-ts@0.1.5 | per-core | Version 7.1.0-beta | d69bb4187d312be5 |
| tsc-ts@0.2.0 | tsc-ts@0.2.0 | per-core | Version 7.1.0-beta | 0c6d3d0956269a64 |
| tsgo@7.0.2 | typescript@7.0.2 | 4 | Version 7.0.2 | f9ecfbdc93753d2c |
| tsgo@7.1.0-beta | typescript@7.1.0-beta | 4 | Version 7.1.0-beta | 498f59d207e22c40 |
| tsrs@0.20.1-ts7.1.0-beta | tsrs@0.20.1-ts7.1.0-beta | 4 | Version 7.1.0-beta (tsrs 0.20.1-ts7.1.0-beta, microsoft/TypeScript@3e9236361fa9) | f84fb09f51fd7c20 |
| tsrs@0.20.1-ts7.1.0-beta+fast | tsrs@0.20.1-ts7.1.0-beta with `--fast` | set by the mode | Version 7.1.0-beta (tsrs 0.20.1-ts7.1.0-beta, microsoft/TypeScript@3e9236361fa9) | f84fb09f51fd7c20 |
| tsrs@7.1.0 | tsrs@7.1.0 | 4 | Version 7.1.2 (tsrs 7.1.0, microsoft/TypeScript@715a8bf8d11b) | 2da0dfdc02db6f33 |
| tsrs@7.1.0+fast | tsrs@7.1.0 with `--fast` | set by the mode | Version 7.1.2 (tsrs 7.1.0, microsoft/TypeScript@715a8bf8d11b) | 2da0dfdc02db6f33 |
