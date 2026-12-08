# @backtickjs/jsx-react-native

React Native's JSX for [Backtick.js](https://backtickjs.dev): React's JSX runtime and compile plugin, from [`@backtickjs/jsx-react`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-react), typed without intrinsic elements. React Native's elements are components, `View` and `Text`, so a `<div>`, in a server component or a script, fails to typecheck instead of failing on the device.

## Install

```sh
npm install react @backtickjs/jsx-react-native @backtickjs/core @backtickjs/bundler @backtickjs/node-plugin
npm install -D @types/react @backtickjs/tsc
```

## Setup

In the server's `tsconfig.json`:

```jsonc
{
  "compilerOptions": {
    "verbatimModuleSyntax": true,
    "jsx": "react-jsx",
    "jsxImportSource": "@backtickjs/jsx-react-native",
  },
}
```

In `package.json`:

```json
{
  "backtick": {
    "plugins": ["@backtickjs/jsx-react-native/plugin"]
  }
}
```

An Expo app adds `@backtickjs/expo/plugin` after it. The [Quick start](https://backtickjs.dev/docs/) sets all of this up.

## What it exports

- `@backtickjs/jsx-react-native/jsx-runtime` and `@backtickjs/jsx-react-native/jsx-dev-runtime`: React's JSX runtime, and a `JSX` namespace without intrinsic elements.
- `@backtickjs/jsx-react-native/plugin`: React's JSX transform, as `@backtickjs/jsx-react` has it.

## Related

- [`@backtickjs/jsx-react`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-react): React's JSX, for the web
- [`@backtickjs/expo`](https://github.com/backtickjs/backtick/tree/main/packages/expo): Expo's compile step
- [Quick start](https://backtickjs.dev/docs/)

## License

MIT
