---
name: nativeweather-style
description: Code style rules for NativeWeather. Use whenever writing, editing or reviewing any TypeScript/TSX code in this repo (apps/expo, apps/api, apps/worker, apps/site, packages/*).
---

# NativeWeather code style

1. **No comments in the code.** Not inline, not JSDoc, not block comments. Name things so the code explains itself. When editing a file that has comments, remove them.
2. **Simple, readable code, not over-typed AI slop.** Let TypeScript infer; write a type only where inference can't work (component props, public function params, data parsed from JSON). No `typeof x` / `keyof typeof x` / `ReturnType<typeof f>` type tricks, no return type annotations, no generics or `as` casts just to look precise. For JSON use an annotated `const data: City[] = await response.json()` instead of `as`. Plain objects and plain functions.
3. **camelCase for all constants, no SCREAMING_CASE.** `export const baseUrl = '…'`, never `export const BASE_URL`.
4. **Arrow functions everywhere** (`const f = () => {}`): components, hooks, helpers. **Exception:** route screens in `apps/expo/src/app/` stay function declarations: `export default function CityScreen() {}`.
5. **Readable names, never one letter.** `(city) => …`, not `(c) => …`. React Native imports that clash with ours are aliased `Native…`: `Text as NativeText`, `type TextProps as NativeTextProps`.
6. **If it takes effort to read, it's wrong.** No `Children`/`isValidElement`/`cloneElement`/recursion tricks; solve it with layout or styles. Drop props nobody in the app passes.
7. **Never `let`, only `const`.** Derive values with expressions or small helpers. Module-level or effect-scoped mutable values live in one `const` object whose fields change: `const latest = { requestId: 0 }` then `latest.requestId += 1`. Persisted UI state uses the MMKV hooks in `apps/expo/src/core/database/useStorage.ts`.

## Component shape

Every component follows `apps/expo/src/ui/components/common/Text.tsx`:

```tsx
import { clsx } from 'clsx';
import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native';

type TextType = 'title' | 'body' | 'caption';

const textStyles = {
	title: 'text-[17px]/6 font-semibold',
	body: 'text-base',
	caption: 'text-sm',
};

interface TextProps extends NativeTextProps {
	type: TextType;
}

export const Text = ({ type, className, ...rest }: TextProps) => (
	<NativeText {...rest} className={clsx('text-label', textStyles[type], className)} />
);
```

- Styling is uniwind `className` (+ `clsx`); variant class maps sit at the top of the file.
- Allowed values spelled out by name in their own union type (`type TextType = 'a' | 'b'`). Layout is whatever `pnpm format` (oxfmt) produces; never fight the formatter.
- Props as `interface <Name>Props extends Native<Name>Props { … }` (or plain `interface <Name>Props { … }`), one prop per line; no `type X = { … }` or inline `A & { … }` intersections.
- Destructure props in the signature with defaults there; pass the rest through with `...rest`.
- Styles go straight into the JSX: `className={clsx(…)}`, `style={{ … }}`. Never a `const xClassName`/`xStyle` holding classes or a style object; only variant maps (`textStyles`) and values shared by several files or elements stay as constants.
- Other derived values get their own named `const` before `return`. Blank line before `return`.
- A component or function whose whole body is one simple expression keeps the short form: `export const MapsView = () => null;`, `const CardSkeleton = () => <Skeleton className="h-32" />;`. Use a block body with `return` only once there are hooks, derived values or JSX spanning several lines.
