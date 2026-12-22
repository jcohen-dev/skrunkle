# Skrunkle

A cozy puzzle game about a cat with a magnet. Collect every coin without pulling in a bomb.

**[Play it in your browser](https://jcohen-dev.github.io/skrunkle/)**

Works on phone and desktop. Phone: swipe or tap. Desktop: WASD or arrow keys.

## What it is

Skrunkle is a colorful mobile puzzle game for casual puzzle fans. A scrunkly, expressive cat moves around a grid one tile at a time, and after every move its magnet pulls in metal objects in straight lines. Collect every coin and piece of scrap without pulling in a bomb. Moving the cat and watching the magnet pull things in should feel clever, readable and fair.

## What I built

- A pure C# rules core with no engine dependency, tested from the command line
- A Unity presentation layer built for portrait touch play
- A mockup-to-sprite art pipeline that exports the game art from one code-drawn design
- A level solver and generator that proves every level can be won
- Hand-rolled tweening and synthesized audio, with no third-party packages
- A crash-safe save system
- This WebGL build, with keyboard controls added for desktop

## By the numbers

| Metric | Value |
|--------|-------|
| Automated rules tests | 700 |
| Levels shipped | 1,030 |
| Levels verified solvable by the solver | 1,030 |
| Chapters | 23 |

## How it was made

Built with Claude Code as a pair programmer. I set the design direction, made the art and gameplay decisions, and playtested; the AI wrote much of the code under my direction.

## Credit

Designed and built by jcohen-dev. [Portfolio](https://jcohen-dev.github.io/portfolio/) | [GitHub](https://github.com/jcohen-dev)

## Copyright

© 2026 jcohen-dev. All rights reserved. The game build is published for viewing and playing only; the source code is private and no licence is granted.
