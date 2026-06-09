# CalorAI Taste Profile

A managed Expo React Native implementation of the CalorAI test task. The app includes the required intro, swipe, and results screens with a dark gradient theme, glass-style panels, progress tracking, tap controls, and left/right swipe decisions.

## Run With Expo Go

```bash
npm install
npm start
```

Scan the QR code with Expo Go on Android or iOS. You can also run `npm run android` or `npm run ios` if you have an emulator or simulator configured.

## Libraries Used

- `expo-linear-gradient` for the dark layered background.
- `expo-blur` for frosted glass on iOS, with an Android fallback that uses translucent layered views, borders, shadows, and elevation.
- `react-native-gesture-handler` for Expo Go gesture compatibility.
- React Native `Animated` and `PanResponder` for swipe physics, card rotation, and like/dislike labels.
- `@expo/vector-icons` for platform-safe icon buttons and bottom navigation.

## Platform Handling

Native blur varies by platform. iOS uses `BlurView` with a dark tint and translucent overlay. Android uses a styled fallback in `GlassPanel` so the glass surfaces still have depth and contrast even when native blur is limited.

## Assumptions And Trade-Offs

- The ClickUp document was accessible and used as the implementation brief.
- The Figma link was present, but the Figma API reported no access and the browser view redirected to recents after loading placeholders. I matched the documented visual requirements: dark gradient background, green accent, frosted glass cards, circular icon actions, progress bar, and glass bottom navigation.
- Navigation is custom and local because the task only needs three screens and no deep linking/authentication.
- Food data is hardcoded from the provided appendix, with Unsplash image widths increased for sharper phone rendering.

## Time Breakdown

- Requirements review and Figma access attempt: 30 minutes.
- Expo scaffold, data model, and screen structure: 60 minutes.
- Swipe interaction, progress, and results logic: 90 minutes.
- Visual polish and Android blur fallback: 60 minutes.
- README and verification: 30 minutes.

## AI Tool Usage

Built with Codex as a coding partner for reading the task brief, structuring the Expo app, implementing the swipe flow, and documenting the trade-offs.
