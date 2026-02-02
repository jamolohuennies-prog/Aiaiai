# Roguelike Mobile Action Game

An engaging top-down action roguelike mobile game built with React Native and TypeScript.

## 🎮 Game Features

### Core Gameplay
- **Top-Down Action Combat**: Fast-paced twin-stick shooter mechanics optimized for mobile
- **Procedural Level Generation**: Each level is randomly generated with unique room layouts and obstacles
- **Progressive Difficulty**: Wave-based enemy spawning with increasing difficulty
- **Multiple Enemy Types**: 
  - Basic enemies with standard stats
  - Fast enemies with high speed and lower health
  - Tank enemies with high health and damage

### Player Mechanics
- Smooth 360-degree movement with left joystick
- Projectile shooting system with right joystick
- Health management with visual feedback
- Score and progression tracking

### Level System
- Dynamic room generation with walls and obstacles
- Collision detection with environment
- Multiple rooms per level (increases with progression)
- New level every 3 waves

## 🎯 Controls

### Touch Controls
- **Left Side of Screen**: Virtual joystick for player movement
- **Right Side of Screen**: Virtual joystick for aiming and shooting
- **Pause Button**: Top-right corner to pause the game

### Gameplay Tips
- Keep moving to avoid enemy contact damage
- Enemies will pathfind directly toward the player
- Use obstacles to funnel enemies
- Manage your shooting cooldown for optimal damage

## 🏗️ Technical Architecture

### Project Structure
```
src/
├── components/
│   ├── GameCanvas.tsx       # Main game rendering component
│   ├── TouchControls.tsx    # Touch input handling
│   └── HUD.tsx              # Heads-up display
├── screens/
│   ├── MainMenuScreen.tsx   # Main menu UI
│   └── GameScreen.tsx       # Main game screen
└── game/
    ├── systems/
    │   ├── GameEngine.ts    # Core game loop and logic
    │   ├── LevelGenerator.ts # Procedural level generation
    │   ├── EnemyAI.ts       # Enemy behavior and AI
    │   └── SpawnSystem.ts   # Enemy spawning logic
    ├── types/
    │   └── index.ts         # TypeScript type definitions
    └── utils/
        ├── math.ts          # Math utility functions
        └── collision.ts     # Collision detection utilities
```

### Key Systems

#### Game Engine
- **60 FPS Game Loop**: Delta time-based updates for smooth gameplay
- **State Management**: Centralized game state with React hooks
- **Collision System**: Circle-circle and circle-rectangle collision detection
- **Physics**: Velocity-based movement with wall collision resolution

#### Level Generation
- Random room size generation
- Procedural obstacle placement
- Wall and door system
- Scalable difficulty

#### Enemy AI
- Simple pathfinding toward player
- Distance-based behavior
- Type-based stat variations
- Health scaling with wave number

#### Spawn System
- Wave-based spawning
- Dynamic spawn rates
- Enemy type distribution based on wave number
- Maximum enemy cap for performance

## 📊 Monetization Foundation

The game includes data structures for future monetization features:

### Lootbox System (Structure Only)
```typescript
interface LootboxData {
  id: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  contents: LootItem[];
}

interface LootItem {
  type: 'weapon' | 'powerup' | 'currency';
  name: string;
  value: number;
}
```

### Progression Tracking
```typescript
interface ProgressionData {
  totalRuns: number;
  highScore: number;
  totalKills: number;
  currency: number;
  unlockedItems: string[];
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 20
- React Native development environment
- iOS Simulator or Android Emulator

### Installation
```bash
# Install dependencies
npm install

# iOS (macOS only)
cd ios && pod install && cd ..
npm run ios

# Android
npm run android
```

### Development
```bash
# Start Metro bundler
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run tests
npm test

# Lint code
npm run lint
```

## 🎨 Visual Design

### Color Scheme
- **Background**: Dark space theme (#0f0f1e, #1a1a2e)
- **Player**: Blue (#4488ff)
- **Enemies**: Red variants (#ff4444, #ff8844, #cc2222)
- **Projectiles**: Green (#44ff44) for player, Red (#ff4444) for enemies
- **UI**: High contrast with opacity overlays

### Performance
- SVG-based rendering for smooth 60 FPS
- Optimized collision detection
- Entity pooling ready for implementation
- Delta time-based updates for consistent gameplay across devices

## 🔧 Customization

### Adding New Enemy Types
1. Add new type to `EnemyType` enum in `types/index.ts`
2. Implement behavior in `EnemyAI.createEnemy()`
3. Add visual styling in `GameCanvas.tsx`

### Adjusting Difficulty
- Modify spawn rates in `SpawnSystem.ts`
- Adjust health multipliers in `EnemyAI.ts`
- Change player stats in `GameEngine.initializeGame()`

### Extending Levels
- Modify room generation in `LevelGenerator.ts`
- Add new obstacle patterns
- Implement room transitions

## 🐛 Known Limitations

- No persistent storage (progress resets on app restart)
- Monetization features are structural only
- Single room type (expandable to multiple biomes)
- No sound effects or music
- No particle effects

## 🔮 Future Enhancements

### Planned Features
- [ ] Persistent save system with AsyncStorage
- [ ] Power-up system
- [ ] Multiple weapon types
- [ ] Boss enemies
- [ ] Sound effects and music
- [ ] Particle effects
- [ ] Leaderboards
- [ ] Daily challenges
- [ ] In-app purchases
- [ ] Character customization
- [ ] Achievement system

## 📝 Code Quality

- **TypeScript**: Full type safety
- **Modular Architecture**: Clear separation of concerns
- **Performance**: Optimized for mobile devices
- **Extensibility**: Easy to add new features
- **Documentation**: Well-commented code

## 📄 License

This project is intended as a foundation for a commercial mobile game. All rights reserved.

## 🤝 Contributing

This is a base implementation. To extend:
1. Follow existing code patterns
2. Maintain TypeScript types
3. Test on both iOS and Android
4. Keep performance in mind (60 FPS target)

## 📞 Support

For issues or questions about the game implementation, please refer to the code documentation in each file.
