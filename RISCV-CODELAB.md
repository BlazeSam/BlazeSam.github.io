# RISC-V Codelab — Notes

Build-it-yourself auto-graded RISC-V exercises. Like CodeLab (turingscraft),
but for RISC-V assembly. Lives on the static arcade site.

## Why static (no backend)
GitHub Pages serves files only — runs no code for you. So the RISC-V
"machine" runs in the browser, in JS. No server, no sandbox risk, no cost.
A backend would need a separate host (Render/Supabase/etc) + sandboxing
untrusted assembly = 1-2 weeks and a security trap. Not worth it yet.

## Core design decisions
- **Registers = `Int32Array(32)`.** JS numbers are 64-bit floats; real regs
  are 32-bit. Int32Array makes every write wrap to 32-bit signed for free —
  no manual overflow handling.
- **`x0` hardwired to 0.** Enforced with `regs[0] = 0` after every
  instruction, like real hardware.
- **Parser is dumb on purpose.** Strip `#` comments, replace commas with
  spaces, split on whitespace. `[op, ...args]`.
- **`check()` is per-exercise.** Interpreter + parser are shared/reusable.
  Each exercise = a prompt + its own `check()`. Later these become
  `exercises.json`.
- **ABI names supported.** `ABI` map turns `t0`/`a0`/`sp`/`ra` into register
  numbers. `reg()` accepts either `x5` or the ABI name.

## ABI register names (memorize these)
| x-num | ABI    | Role                        | Saved by |
|-------|--------|-----------------------------|----------|
| x0    | zero   | constant 0                  | —        |
| x1    | ra     | return address              | caller   |
| x2    | sp     | stack pointer               | callee   |
| x3    | gp     | global pointer              | —        |
| x4    | tp     | thread pointer              | —        |
| x5-7  | t0-t2  | temporaries                 | caller   |
| x8    | s0/fp  | saved / frame pointer       | callee   |
| x9    | s1     | saved                       | callee   |
| x10-11| a0-a1  | args + return values        | caller   |
| x12-17| a2-a7  | args                        | caller   |
| x18-27| s2-s11 | saved                       | callee   |
| x28-31| t3-t6  | temporaries                 | caller   |

- **a-registers**: pass arguments, return results (a0/a1).
- **s-registers**: survive across a function call (callee must save/restore).
- **t-registers**: scratch, a called function may clobber them.

## Instructions supported now
`addi rd, rs1, imm` · `add rd, rs1, rs2` · `sub rd, rs1, rs2` · `mv rd, rs1`
Registers only. No memory, no branches, no floats yet.

## Roadmap (build order — each ships something working)
1. [x] RV32I core: registers, dumb parser, run loop.
2. [x] One exercise + editor + Run button + register display.
3. [x] ABI names.
4. [ ] `mul` / `div` (RV32M) — trivial, JS `*` and `/`.
5. [ ] `ecall` + a terminal `<div>` for print int / print string / read input.
6. [ ] Branches/jumps: `beq`, `bne`, `blt`, `jal`, `jalr` (needs a program
       counter loop instead of straight line-by-line).
7. [ ] Memory + `lw`/`sw` + a stack (sp).
8. [ ] Procedures: calling convention, save/restore s-regs, ra.
9. [ ] Floats (RV32F): separate f0-f31 register file.
10. [ ] Multiple exercises via `exercises.json`.
11. [ ] Accounts LAST — localStorage is per-browser/fake; real accounts
        (friend logs in anywhere) need Supabase/Firebase, still static-friendly.

## Gotcha waiting at step 6
Right now execution is straight top-to-bottom (a `for` over lines). Branches
and jumps break that — you need a **program counter** (index into the
instructions) and a `while` loop that can jump the PC around. That's the one
real refactor ahead. Everything before it is additive.

## Files
- `codelab.html` — the whole thing (editor + sim + one exercise), self-contained.
