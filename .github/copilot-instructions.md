# Copilot / AI Agent Instructions for MyApp

Purpose: Help an AI agent become productive quickly in this Expo + React Native (expo-router) template.

**Big Picture**
- **App type**: Expo app using `expo-router` (file-based routing). Main entry is `"main": "expo-router/entry"` in `package.json`.
- **Two copies**: There is a root app and a near-duplicate at `MyAppExpo/`. Use the root folder by default (`c:\Users\kamal\MyApp`) unless instructed otherwise.
	Note: example files were merged from `MyAppExpo/` into the root `app/` (e.g. `app/hello.tsx`, `app/(tabs)/index.tsx`). The root folder (`.`) is now the authoritative workspace for agents.
- **Routing**: Routes are defined by files under `app/`. Group folders like `(tabs)` are route groups — e.g. `app/(tabs)/_layout.tsx` defines the tab navigator.

**How To Run / Dev Workflow**
- **Install deps**: `npm install` at repo root.
- **Start Metro / Dev server**: `npx expo start` (or `npm start`). Use `w` in the Expo terminal to open web, `a`/`i` for Android/iOS emulators.
- **Platform-specific**: `npm run android`, `npm run ios`, `npm run web` map to `expo start` variants.
- **Reset starter content**: `npm run reset-project` runs `scripts/reset-project.js` and may move `app`, `components`, `hooks`, `constants`, `scripts` into `app-example` — ask before running.
- **Lint**: `npm run lint` (uses `eslint-config-expo`).

**TypeScript / Imports**
- Path alias: `@/*` -> `./*` as declared in `tsconfig.json`. Use `@/components/...` and `@/assets/...` consistently.
- `tsconfig.json` has `strict: true` — keep types explicit and prefer updating types over silencing errors.

**Key Patterns & Conventions (copyable examples)**
- Themed components: `components/themed-view.tsx` and `components/themed-text.tsx` use `hooks/use-theme-color.ts` and `hooks/use-color-scheme.ts`. Follow their prop pattern: optional `lightColor`/`darkColor` props and `type` for text variants.
- File-based routing example: `app/(tabs)/explore.tsx` references `app/(tabs)/index.tsx`. To add a new tab screen, create `app/(tabs)/yourScreen.tsx` and register an icon in `app/(tabs)/_layout.tsx` using `Tabs.Screen`.
- Assets: use `require('@/assets/images/your.png')` for static images (see `explore.tsx`).
- Global side-effects: `app/_layout.tsx` imports `react-native-reanimated` for runtime side-effects — keep that import present and early to avoid runtime animation issues.

**Files To Know / Where To Make Changes**
- Routing + entry: `app/_layout.tsx`, `app/(tabs)/_layout.tsx`, files under `app/` for screens.
- UI primitives: `components/themed-*`, `components/ui/*` (e.g. `icon-symbol.tsx`, `collapsible.tsx`, `parallax-scroll-view.tsx`).
- Theme constants: `constants/theme.ts` (Colors, Fonts) — update here for app-wide colors.
- Hooks: `hooks/use-theme-color.ts`, `hooks/use-color-scheme.ts` — canonical place for platform/color logic.
- Project scripts: `package.json` and `scripts/reset-project.js`.

**Common Code Changes — Minimal Examples**
- Add a screen: Create `app/newscreen.tsx` exporting a default React component. Expo-router auto-registers it.
- Add a tab: Create `app/(tabs)/new.tsx` then modify `app/(tabs)/_layout.tsx` to add a `Tabs.Screen name="new"` entry and a `tabBarIcon` using `IconSymbol`.
- Use theme colors: Call `useThemeColor({ light: '#fff', dark: '#000' }, 'background')` or use `ThemedView`/`ThemedText` wrappers.

**Gotchas & Preservation Rules**
- Do not remove `import 'react-native-reanimated';` top-level side-effect import (in `app/_layout.tsx`).
- Avoid changing `main` in `package.json` — app bootstraps through `expo-router/entry`.
- `scripts/reset-project.js` can move/delete directories — ensure backups before running in automated edits.
- Keep `@/*` path alias in mind when moving files; update `tsconfig.json` if adding new root-level alias.

**Testing / Linting**
- No unit tests present by default. Use `npm run lint` to check code style and common errors.

If anything here is unclear or you want more examples (e.g., add a new native module, add CI steps, or convert a component to use hooks+types), tell me which area to expand and I will iterate.
