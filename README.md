# CalorAI Taste Profile

A managed Expo React Native implementation of the CalorAI test task. The app includes the required intro, swipe, and results screens with a dark gradient theme, glass-style panels, progress tracking, tap controls, left/right swipe decisions, a glass bottom nav, and a numeric taste summary.

## Run With Expo Go

```bash
npm install
npm start
```

Scan the QR code with Expo Go on Android or iOS. You can also run `npm run android` or `npm run ios` if you have an emulator or simulator configured.

## Libraries Used

- `expo-linear-gradient` for the dark layered background.
- `expo-blur` for frosted glass on iOS, with an Android fallback that uses translucent solid surfaces, subtle borders, low elevation, and a very light gradient wash so the UI never renders empty or broken.
- `react-native-gesture-handler` for Expo Go gesture compatibility.
- React Native `Animated` and `PanResponder` for swipe physics, card rotation, and like/dislike labels.
- Built-in text symbols and emoji for the Figma-style quiz controls and profile highlights.

## Platform Handling

Native blur varies by platform. iOS uses `BlurView` with a dark tint and rounded clipping. Android uses a styled fallback in `GlassPanel`: a semi-transparent dark layer, subtle border, small elevation, and a faint gradient wash. This follows the task guidance to avoid broken/empty glass when native Android blur support differs from iOS.

## Bonus Features

- Undo last choice from the swipe screen.
- Subtle onboarding fade/slide animation.

## Assumptions And Trade-Offs

- The ClickUp document was accessible and used as the implementation brief.
- The exported frames in `figma_export_images` were used as the visual source of truth after the Figma API/browser session could not access the live file.
- Food data is hardcoded from the provided appendix.

## Time Breakdown

- Requirements review and Figma access attempt: 30 minutes.
- Expo scaffold, data model, and screen structure: 60 minutes.
- Swipe interaction, progress, and results logic: 90 minutes.
- Visual polish and Android blur fallback: 60 minutes.
- README and verification: 30 minutes.

## AI Tool Usage

Built with Codex as a coding partner for reading the task brief, structuring the Expo app, implementing the swipe flow, and documenting the trade-offs.
