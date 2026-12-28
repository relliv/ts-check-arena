# vite

> **`tsc-rs@0.9.1`** is **4.1×** faster than `tsgo@7.1.2`: 2.21 s for one pass over 11 configs. 10 of 10 checkers report exactly the reference's diagnostics.

| | |
|---|---|
| **Machine** | Cobalt 100, 4 cores, 16 GiB |
| **System** | Windows 11 Enterprise (10.0.26200), Node v26.15.1, CI runner `windows-11-arm` |
| **When** | 2026-12-28 20:16 UTC, 18 min |
| **Method** | median of 5 rounds after one warm-up; checker order rotated every round |
| **Configs** | 11 checked, 0 through a shadow config, 0 rejected |
| **Reference** | `tsgo@7.1.2` |
| **Run** | `2026-12-28-2016-cobalt-100-win32-vite` |

## Speed, as shipped

One pass checks every config once, one after another. Wall and CPU time are summed over the pass; peak memory is the largest single config.

| Checker | Wall | Range | vs reference | CPU | Peak |
|---|--:|--:|--:|--:|--:|
| `tsc-rs@0.9.1` | **2.21 s** | 2.18 to 2.24 | 4.1× | 4.88 s | 171 MiB |
| `tsc-rs@0.9.1+fast` | **2.22 s** | 2.19 to 2.28 | 4.0× | 4.89 s | 171 MiB |
| `bun@1.5.0` | **3.16 s** | 3.11 to 3.23 | 2.8× | 7.34 s | 175 MiB |
| `bun@1.4.3` | **4.84 s** | 4.80 to 5.00 | 1.9× | 10.25 s | 204 MiB |
| `tsc-rs@0.8.0` | **6.86 s** | 6.69 to 7.25 | 1.3× | 12.30 s | 608 MiB |
| `tsc-rs@0.7.0` | **6.91 s** | 6.74 to 7.24 | 1.3× | 12.41 s | 608 MiB |
| `tsgo@7.1.2` | **8.97 s** | 8.82 to 9.25 | 1.0× | 17.91 s | 527 MiB |
| `tsgo@7.1.0-beta` | **11.93 s** | 11.76 to 12.29 | 0.8× | 22.34 s | 693 MiB |
| `tsgo@7.0.2` | **16.80 s** | 16.60 to 17.24 | 0.5× | 30.94 s | 957 MiB |
| `tsc@6.0.3` | **55.03 s** | 1 round, baseline | 0.2× | 85.30 s | 944 MiB |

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
| `tsgo@7.0.2` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |
| `tsgo@7.1.0-beta` | ✅ identical | 11 | 0 | 0 | 0 | 0 | 0 |

Extra: diagnostics only that checker reported. Missing: diagnostics only the reference reported. The full output of every differing config is in parity/.

## Checkers

| Checker | Package | Default threads | Version output | Binary sha256 |
|---|---|---|---|---|
| tsgo@7.1.2 | typescript@7.1.2 | 4 | Version 7.1.2 | 914ca76bc15330bc |
| bun@1.4.3 | bun@1.4.3 | per-core | 1.4.3 | b662cf80f9328660 |
| bun@1.5.0 | bun@1.5.0 | per-core | 1.5.0 | 6f5e9c6bdcbbf050 |
| tsc@6.0.3 | typescript@6.0.3 | 1 | Version 6.0.3 | 2cffde0b8c6760df |
| tsc-rs@0.7.0 | tsc-rs@0.7.0 | 4 | Version 7.1.0-dev | 620d712a8a8a629c |
| tsc-rs@0.8.0 | tsc-rs@0.8.0 | 4 | Version 7.1.0-dev | b409237058a8c25c |
| tsc-rs@0.9.1 | tsc-rs@0.9.1 | 4 | Version 7.2.0-dev.20261208.1 | 6ad6487f350aed2f |
| tsc-rs@0.9.1+fast | tsc-rs@0.9.1 with `--fast` | set by the mode | Version 7.2.0-dev.20261208.1 | 6ad6487f350aed2f |
| tsgo@7.0.2 | typescript@7.0.2 | 4 | Version 7.0.2 | 2ec832b3d17ce256 |
| tsgo@7.1.0-beta | typescript@7.1.0-beta | 4 | Version 7.1.0-beta | 56d73f78be9efa2c |
