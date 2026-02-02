# Roguelike Mobile - Action Roguelike Game

A fully-featured action roguelike mobile game built with React Native and TypeScript. This game features procedural level generation, multiple enemy types, progressive difficulty, and a solid foundation for future monetization.

## 🎮 Game Overview

**Genre**: Top-Down Action Roguelike  
**Platform**: React Native (iOS/Android)  
**Language**: TypeScript  

### Key Features

✅ **Complete Game Loop** - Main menu → Gameplay → Game over → Restart  
✅ **Procedural Level Generation** - Randomly generated rooms with obstacles  
✅ **Multiple Enemy Types** - Basic, Fast, and Tank enemies with unique behaviors  
✅ **Progressive Difficulty** - Wave-based spawning with increasing challenge  
✅ **Intuitive Touch Controls** - Twin-stick style mobile controls  
✅ **Real-time Combat** - 60 FPS gameplay with smooth animations  
✅ **Visual Feedback** - Health bars, score tracking, and HUD elements  
✅ **Pause & Resume** - Full game state management  
✅ **Monetization Ready** - Data structures for lootboxes and progression  

## 🚀 Quick Start

### Prerequisites
- Node.js >= 20
- React Native development environment
- iOS Simulator (macOS) or Android Emulator

### Installation

```bash
# Install dependencies
npm install

# For iOS (macOS only)
cd ios && pod install && cd ..

# Run on iOS
npm run ios

# Run on Android
npm run android
```

### Development Commands

```bash
npm start          # Start Metro bundler
npm test           # Run test suite
npm run lint       # Run ESLint
npx tsc --noEmit   # Type check
```

## 📖 Documentation

- **[GAME_README.md](./GAME_README.md)** - Comprehensive game documentation, architecture, and features
- **[QUICKSTART.md](./QUICKSTART.md)** - Quick start guide and troubleshooting

## 🎯 Game Controls

- **Left side of screen**: Virtual joystick for movement
- **Right side of screen**: Virtual joystick for aiming and shooting
- **Pause button**: Top-right corner

## 🏗️ Project Structure

```
src/
├── components/          # Reusable React components
│   ├── GameCanvas.tsx   # Game rendering with SVG
│   ├── TouchControls.tsx# Touch input handling
│   └── HUD.tsx          # Heads-up display
├── screens/             # Main application screens
│   ├── MainMenuScreen.tsx
│   └── GameScreen.tsx
└── game/                # Core game logic
    ├── systems/         # Game systems
    │   ├── GameEngine.ts      # Main game loop
    │   ├── LevelGenerator.ts  # Procedural generation
    │   ├── EnemyAI.ts         # Enemy behavior
    │   └── SpawnSystem.ts     # Enemy spawning
    ├── types/           # TypeScript definitions
    └── utils/           # Utility functions
        ├── math.ts      # Vector math
        └── collision.ts # Collision detection
```

## 🎨 Technical Highlights

### Performance
- 60 FPS gameplay loop using requestAnimationFrame
- Delta time-based updates for consistent gameplay
- Optimized collision detection
- SVG-based rendering for smooth graphics

### Code Quality
- Full TypeScript type safety
- Comprehensive test coverage (24 tests)
- Modular architecture
- Clean separation of concerns
- Well-documented code

### Game Systems
- **Physics Engine**: Custom collision detection and resolution
- **AI System**: Pathfinding enemies with type-based behaviors
- **Level Generator**: Procedural room generation with obstacles
- **Spawn System**: Dynamic enemy spawning with difficulty scaling

## 🧪 Testing

The project includes comprehensive tests:

- Game engine logic tests
- Math utility tests
- Collision detection tests
- Component smoke tests

Run tests with: `npm test`

## 📊 Monetization Foundation

The game includes data structures for future monetization:

- **Lootbox System**: Rarity-based reward structure
- **Progression Tracking**: Persistent player statistics
- **Currency System**: In-game currency framework
- **Unlockable Items**: Item unlock system

These are structural foundations ready for implementation.

## 🔮 Future Enhancement Ideas

- Persistent save system with AsyncStorage
- Power-ups and weapon variety
- Boss enemies and special encounters
- Sound effects and background music
- Particle effects and visual polish
- Leaderboards and achievements
- In-app purchases
- Character customization
- Daily challenges
- Multiple biomes/themes

## 📱 Compatibility

- **iOS**: iOS 13.0+
- **Android**: Android 6.0+ (API level 23)
- **Development**: Tested on iOS Simulator and Android Emulator

## 🛠️ Tech Stack

- **Framework**: React Native 0.83.1
- **Language**: TypeScript 5.8.3
- **Graphics**: react-native-svg 15.0.0
- **Input**: react-native-gesture-handler 2.14.0
- **Testing**: Jest 29.6.3
- **Linting**: ESLint 8.19.0

## 📄 License

All rights reserved. This project is a foundation for a commercial mobile game.

## 🤝 Development

The codebase is designed for easy extension:

1. Follow existing TypeScript patterns
2. Maintain modular architecture
3. Add tests for new features
4. Keep performance in mind (60 FPS target)
5. Test on both iOS and Android

## 💡 Key Implementation Details

### Game Loop
- Uses requestAnimationFrame for 60 FPS
- Delta time calculation for frame-independent movement
- Separate update and render cycles

### Touch Controls
- Custom virtual joystick implementation
- Supports simultaneous movement and shooting
- Optimized for mobile touch events

### Collision System
- Circle-circle collision for entities
- Circle-rectangle collision for walls
- Collision resolution with push-back

### AI System
- Simple but effective pathfinding
- Distance-based behavior
- Type-based stat variations

## 🎮 Gameplay Features

### Player Mechanics
- Smooth 360° movement
- Projectile-based combat
- Health system with regeneration potential
- Score tracking and progression

### Enemy Types
1. **Basic Enemy**: Balanced stats, standard behavior
2. **Fast Enemy**: High speed, lower health
3. **Tank Enemy**: High health and damage, slower movement

### Level System
- Procedural room generation
- Dynamic obstacle placement
- Difficulty scaling with level number
- Wave-based progression

## 📞 Support

For technical questions or issues, refer to:
- Code documentation in source files
- GAME_README.md for detailed information
- QUICKSTART.md for setup help

---

**Built with ❤️ using React Native and TypeScript**
