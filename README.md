# Solid: hotkeys wait for a running action

Reproduction for [TanStack Hotkeys](https://github.com/TanStack/hotkeys), written by Claude (AI) for @Sheraff.

```sh
npm install
npm run dev
```

1. Press <kbd>S</kbd>: starts a 3 s `action`
2. Press <kbd>H</kbd>: toggles an unrelated signal

Help should open at once. It opens when the action ends.

The Help button is not affected. Neither is the hotkey, with plain `formatForAria` instead of `createFormatForAria()`.
