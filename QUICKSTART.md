# Quick Start Guide

## Running the Game

### Prerequisites Check
```bash
# Verify Node.js version (must be >= 20)
node --version

# Verify npm
npm --version
```

### Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **iOS Setup** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

### Running the Game

**Start Metro Bundler** (in one terminal):
```bash
npm start
```

**Run on iOS** (in another terminal):
```bash
npm run ios
```

**Run on Android**:
```bash
npm run android
```

## Testing the Game

### Controls
- **Left side of screen**: Touch and drag to move your character
- **Right side of screen**: Touch and drag to aim and shoot
- **Pause button**: Top-right corner

### Gameplay Flow
1. Launch the app → Main Menu appears
2. Tap "START GAME" → Game begins
3. Survive waves of enemies
4. Game Over → View stats and restart or return to menu

## Development

### Type Checking
```bash
npx tsc --noEmit
```

### Linting
```bash
npm run lint
```

### Running Tests
```bash
npm test
```

## Troubleshooting

### Metro Bundler Issues
```bash
# Reset cache
npm start -- --reset-cache
```

### iOS Build Issues
```bash
cd ios
pod install --repo-update
cd ..
```

### Android Build Issues
```bash
cd android
./gradlew clean
cd ..
```

### Common Issues

**Issue**: Touch controls not working
- **Solution**: Ensure `react-native-gesture-handler` is imported first in `index.js`

**Issue**: Game runs slowly
- **Solution**: Run in Release mode for better performance
  - iOS: `npm run ios -- --configuration Release`
  - Android: Build release APK

**Issue**: SVG not rendering
- **Solution**: Ensure `react-native-svg` is properly linked
  - iOS: Run `cd ios && pod install`
  - Android: Rebuild the app

## Performance Tips

- Test on physical devices for accurate performance
- Use Release builds for performance testing
- Monitor frame rate (should maintain 60 FPS)
- Check memory usage in development tools

## Next Steps

1. Read `GAME_README.md` for detailed documentation
2. Explore `src/game/systems/` to understand game logic
3. Customize enemy types in `src/game/systems/EnemyAI.ts`
4. Adjust difficulty in `src/game/systems/SpawnSystem.ts`
5. Modify visuals in `src/components/GameCanvas.tsx`

## Support

For technical issues:
1. Check TypeScript errors: `npx tsc --noEmit`
2. Check console logs in Metro bundler
3. Review React Native documentation
4. Check game logic in `src/game/systems/GameEngine.ts`
