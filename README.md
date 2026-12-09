# PolyStruct C — Mastering Polynomials in C with Structures

An interactive single-page educational web application built with **React**, **Tailwind CSS**, and **Lucide Icons** that visually teaches **Polynomial Representation and Operations in C using `struct` Arrays**.

Created **By Dharmith KIshan**.

## Features & Sections

1. **Overview & Interactive Polynomial Anatomy:** Breaks down $5x^3 - 2x + 7$ into interactive term cards illustrating `coeff`, `exp`, and polynomial degree.
2. **1D Array vs. `struct Term` Comparison:** Demonstrates why `int poly[101]` wastes 99 zero slots on sparse polynomials like $5x^{100} + 2$ compared to a 2-slot `struct Term` array, with a comparison table and key advantage cards.
3. **Interactive Addition Visualizer:** Step-by-step two-pointer merge (`i`, `j`, `k`) with Play/Pause, Next/Previous Step, Reset, presets, custom term inputs, and line-synchronized C code.
4. **Interactive Multiplication Visualizer:** Nested loop distribution and `res[0..k-1]` scan (`m`) animation showing like-term merging and appending with line-synchronized C code.
5. **Real-World Applications:** Covers Computer Algebra Systems, Computer Graphics & Animation, Signal Processing, Control Systems & Robotics, Cryptography & Error-Correcting Codes, and Physics/Engineering Simulations.
6. **Complete Compiler-Ready C Programs:** C89/C99-compatible source tabs (Read & Display, Add Polynomials, Multiply Polynomials) with copy buttons and sample console I/O.

## Getting Started

```bash
npm install
npm run dev
```

### Production Build & Lint

```bash
npm run lint
npm run build
```
