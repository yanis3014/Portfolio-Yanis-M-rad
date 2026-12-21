#!/bin/sh
# Compile le solveur C en WebAssembly. Nécessite clang et wasm-ld (LLVM).
set -e
cd "$(dirname "$0")"
clang --target=wasm32 -std=c11 -Os -Wall -Wextra -ffreestanding -fno-builtin -nostdlib \
  -mbulk-memory -Wl,--no-entry -Wl,--strip-all -o ../public/nonogram.wasm nonogram.c
ls -l ../public/nonogram.wasm
