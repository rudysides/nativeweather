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

## Spacing and layout

1. **The parent spaces its children with `gap`; children get no margins.** No `mt-*`/`mb-*` on siblings and no `pb-2` on a title to push the next element down: `<View className="gap-2"><Text …>{title}</Text>…</View>`.
2. **A component never sets its own outer margin.** Whoever places it decides the space around it. Known exception: `DaysToggle` keeps `mb-4` because `ModalScreen` toolbars rely on it.
3. **One child needs a different gap? Group the others in a nested `View` with its own `gap`** instead of adding a compensating margin (see `SmartSummary`, `StatusView`).
4. **Negative margins only for full-bleed and percentage gutters:** the phone hero (`-mx-4 -mt-2`, cancelling `ScreenWrapper`'s `px-4 pt-2`) and the `-m-2` + `p-2` cell gutter in `MetricCards` (Yoga has no `calc()`, so `gap` can't replace it).
5. **Only scale values.** Half steps are fine (`pt-3.5`, `h-33.5`); arbitrary `[…px]` only for values off the 0.25rem grid. Breakpoints by name (`md:`, `lg:`, `xl:`), never `min-[104rem]:`.
6. **Breakpoints in JS match `theme.css`:** `sm` 736px, `md` 768px, `lg` 1120px, `xl` 1664px. `matchMedia`/`useWindowDimensions` thresholds use exactly these.
7. **Shared values:**
   - card padding `p-4`, the same at the top and the bottom;
   - card header → content `gap-2` (8px between boxes, as in `MetricCard`; don't compensate line-height optically);
   - section title → card `gap-2`;
   - page title → content `gap-4`;
   - siblings on a screen and in a column `gap-4`.
8. **Separators are hairline:** `<Separator />`, or `border-separator` + `style={{ borderBottomWidth: StyleSheet.hairlineWidth }}` when the row draws its own line. Never `border-b`.
9. **No layout classes without an effect:** no `justify-between` when a child is `flex-1`, no `gap` or wrapper around a single child, no spacer `<View className="h-2" />`. Known exception: `DesktopShell`'s `contentHeader` spacer, kept so `ScreenWrapper` stays free of Tauri checks.
