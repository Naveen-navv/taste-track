# CalorAI Taste Profile

A React Native (Expo) app that lets users build a food taste profile by swiping through food cards — swipe right to like, left to dislike. Built as the CalorAI developer test task with three core screens, a glassmorphism aesthetic that works on both iOS and Android, and smooth 60fps swipe animations.

## Setup & Installation

### Prerequisites

- Node.js 18+
- Expo Go app installed on your iOS or Android device

### Running the App

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS). Alternatively:

```bash
npx expo start --android   # Launch on Android emulator
npx expo start --ios        # Launch on iOS simulator
```

Targets **Expo SDK 54** with the managed workflow — no native build step required.

## Screens

1. **Intro Screen** — Welcome card with fade-in/slide-up animation and a "Start Swiping" CTA.
2. **Swipe Screen** — Card stack with gesture-based swiping (left = dislike, right = like), tap action buttons, a live progress bar, and undo support.
3. **Results Screen** — Taste profile summary: liked/disliked/super/unsure counts, key highlights with horizontal paging, lifestyle goals, food lists, and favorite cuisines.

A glass-styled **bottom navigation bar** persists across all screens with Start, Taste, and Profile tabs.

## Libraries Used

| Library | Why |
|---------|-----|
| `expo` (~54.0.0) | Managed workflow runtime — runs in Expo Go on both platforms with no native build step. |
| `expo-blur` | Native backdrop blur (`BlurView`) for the glass effect on iOS. |
| `expo-linear-gradient` | Background gradient base and every sheen/highlight gradient inside the glass cards. Used heavily on Android since native blur isn't available there in Expo Go. |
| `react-native-gesture-handler` | Required by Expo for gesture support; provides the `GestureHandlerRootView` wrapper. |
| `react-native-safe-area-context` | Safe area insets for notch and bottom indicator. |
| `@expo/vector-icons` (bundled with Expo) | Ionicons for the action buttons (heart, close, star). Chosen over Unicode glyphs because some Android devices render `♥` as a colored emoji even with the text-presentation variation selector. |

**Why not react-native-reanimated?** The built-in `Animated` API with `PanResponder` produced smooth 60fps swipe animations with card rotation, spring snap-back, and timed fly-off. Reanimated's worklet model shines on more complex multi-gesture compositions; for a single-card swipe deck it would have added build complexity without a visible UX win.

**Why not react-navigation?** The app has a linear flow (Intro → Swipe → Results) plus a bottom nav that jumps between those three screens. A single `useState` for the active screen handles this; a router would have been ceremony.

## Platform Differences (iOS vs Android)

### Glass morphism — the core technical challenge

The Figma calls for frosted-glass cards across all three screens. `expo-blur` provides real native backdrop blur on iOS, but Android in Expo Go can't blur arbitrary views. The fallback had to look comparably "glass" rather than a flat semi-transparent rectangle.

**iOS path** (`GlassPanel.tsx`):

A single `BlurView` with `tint="dark"` for the native backdrop blur, layered with a subtle diagonal `LinearGradient` for the sheen and a thin inset highlight line at the top edge.

**Android path** — compositing glass from scratch:

Since there's no real blur to lean on, the surface is built out of five stacked translucent layers inside one clipped `View`, from bottom to top:

1. **`solidBackdrop`** — `rgba(0,0,0,0.3)`. Partially blocks the background so chaotic ambient color doesn't leak through unevenly. Without this any non-uniform background would create visible shapes inside the card.
2. **`tintLayer`** — `rgba(64,64,70,0.22)`. The actual glass tint, a cool gray.
3. **Diagonal sheen** — 3-stop white `LinearGradient` (`7.5% → 1.5% → 4.5%`) going top-left to bottom-right. Simulates light catching the glass at an angle.
4. **Top glow** — vertical `LinearGradient` (`5.5% → 0%`) fading down over the top 45% of the surface. Simulates ambient light hitting the upper half.
5. **Top edge highlight** (`topEdge`) — a `1px` white line at 14% opacity inset 24px from the corners. Reads as the lit rim of the glass.

Plus a `1px` border at `rgba(255,255,255,0.12)` around the outside.

### The `elevation` shadow bug — most interesting find

The Android cards initially showed a persistent "rectangle within a rectangle" artifact: a darker band hugging the inside perimeter of each card with a sharp transition to a lighter center. This survived every gradient tweak, opacity adjustment, and background simplification we tried.

Root cause: **`elevation: 4` on the card style**. Android draws elevation shadows directly beneath the view, shaped as the view's rounded rectangle. With an opaque view the shadow is hidden behind the view. With our **translucent** card, the shadow under the card was *showing through it* — a darker band tracking the card outline, ending sharply where the shadow penumbra ended. The result cards never showed it because they sit on the solid black results screen, where a black shadow through the card is invisible.

The fix was removing `elevation` entirely. Depth could have been re-added with a real drop shadow on a wrapper view outside the clipped card; in practice the layered sheen + border carry enough of a glass feel that the extra cue wasn't needed.

### Faked radial blur for the ambient background glows

The intro and swipe screens have soft blue (top-left) and green (bottom-right) ambient glows. A single low-opacity circle has a visible hard edge, which can create the same "shape inside the card" perception when seen through a translucent surface.

Each glow in `GradientShell.tsx` is rendered as the `BlurredGlow` component — **five concentric circles** scaled from `1×` to `2.8×` with fading opacity (`6% → 1.5%`). The stepped radial falloff reads as a soft blurred glow with no perceptible edge.

### Bottom navigation

A persistent glass-styled bar (`BottomNav`) reuses the same `GlassPanel` component, so it gets native blur on iOS and the multi-layer composition on Android — same visual language across the app.

### Icons

`@expo/vector-icons/Ionicons` for the action buttons (heart, close, star) to guarantee consistent white rendering. Unicode `♥` will sometimes render as a colored emoji on Android even with the `︎` text-presentation selector.

## Bonus Features

- **Undo last swipe** — Button appears after the first choice, reverts the most recent decision.
- **Onboarding animation** — Intro card fades in and slides up on mount.
- **Card rotation during swipe** — Cards tilt up to ±10° based on drag distance.
- **Spring snap-back** — Cards spring back to center if the swipe doesn't cross the threshold.
- **Profile generation** — Results screen scores swipes by tag and category to derive traits (e.g., Carnivore vs Plant-Forward, top cuisine).
- **Horizontal highlight paging** — Key Highlights section supports swipe-to-page with dot indicators.
- **Summary metrics** — Numeric breakdown of liked, disliked, unsure, and super-liked counts.

## Assumptions & Trade-offs

- The exported Figma frames (in `figma_export_images/`) were the visual source of truth since the live Figma file required authenticated access.
- The Figma uses emoji-style food icons on cards rather than the Unsplash photos referenced in the appendix data, so the implementation uses emoji to match the design.
- Food data is hardcoded from the provided appendix JSON.
- The Android glass surface intentionally has a partial solid backdrop. Going fully translucent reintroduces background-bleed-through artifacts (including the "rectangle within rectangle" effect described above). The current backdrop opacity is the lowest value at which the surface stayed clean across the intro/swipe ambient background.
- The chosen Android composition deliberately omits `elevation` for the same reason — see the dedicated section above.

## Time Breakdown

| Phase | Time |
|-------|------|
| Requirements review and Figma inspection | 30 min |
| Expo scaffold, data model, screen structure | 60 min |
| Swipe interaction, progress tracking, results logic | 90 min |
| Initial glass implementation and bottom nav | 60 min |
| Android glass debugging (elevation shadow finding, layer composition, glow blur) | 90 min |
| Bonus features (undo, intro animation, profile logic, paging) | 45 min |
| README, commit cleanup, verification | 30 min |
| **Total** | **~6.5 hours** |

## AI Tool Usage

Built with **Claude Code** as a coding partner for:

- Structuring the Expo app and screen components.
- Implementing the swipe gesture flow with `PanResponder` and `Animated`.
- Iterating on the Android glass morphism composition.
- Identifying the `elevation`-shadow-through-translucent-card root cause when the rectangle artifact persisted across other attempted fixes.
- Designing the concentric-circle fake-blur for the ambient glows.
- Writing and refining this README.

AI was the accelerator; architecture, visual judgment calls, and the "is this artifact actually gone" verification on real hardware were mine.
