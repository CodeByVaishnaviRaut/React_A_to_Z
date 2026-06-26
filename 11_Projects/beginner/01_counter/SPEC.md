# 🧮 Project 01 — Counter

**Modules**: 1

## Requirements
- Display a number (start at 0).
- "+" / "−" buttons.
- Step input (default 1).
- Reset button.
- Show "Even" / "Odd" beneath the number.

## Wireframe
```
    Counter
    -------
        7
   [-]  [reset]  [+]
   step [ 1 ]
   Odd
```

## Stretch
- Persist count to localStorage.
- Keyboard shortcuts: ↑/↓ to increment/decrement.
- Min/Max bounds with disabled buttons.

## Hints
- One state: `count`. One state: `step`.
- Use functional updates: `setCount(c => c + step)`.
