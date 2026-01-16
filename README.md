# 🚂 Trainkit-react - 2D Train Simulator

A modular 2D train simulator built with React, TypeScript, and Vite. Port of Opaku's Train Kit sprites into an interactive web application.

## ✨ Features

- **Interactive Train Control** - Speed slider with smooth acceleration/deceleration
- **Modular Components** - Scene, Train, Wagon, Environment, and Controls
- **Multiple Wagon Types** - Heads, powered/unpowered cars, EMU units
- **Dynamic Environments** - Tunnel, station, terminus locations
- **Weather Effects** - Rain, snow, fog with animations
- **Day/Night Cycle** - Day, dawn, dusk, and night modes
- **Direction Control** - Reversible trains with automatic wagon reordering
- **Door Animation** - Open/close doors with sprite switching

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🎮 How to Use

1. **Control Speed** - Use the slider to adjust train speed from 0 to max km/h
2. **Change Direction** - Click the direction button to reverse the train
3. **Open Doors** - Toggle doors open/closed at stations
4. **Set Environment** - Choose location (Normal, Tunnel, Station, Terminus)
5. **Change Weather** - Select weather conditions (Clear, Rain, Snow, Fog)
6. **Adjust Time** - Pick time of day (Day, Dawn, Dusk, Night)

## 📁 Project Structure

```
src/
├── components/        # React components
│   ├── Scene.tsx     # Main scene container with background
│   ├── Train.tsx     # Train composition (multiple wagons)
│   ├── Wagon.tsx     # Individual wagon rendering
│   ├── Environment.tsx  # Environment effects & states
│   └── Controls.tsx  # Train control UI
├── styles/           # Component-specific CSS
├── hooks/
│   └── use-controls.ts  # Train control logic & physics
├── types/
│   └── train.types.ts   # TypeScript definitions
├── data/
│   └── train-configs.ts # Pre-configured trains
└── App.tsx           # Main application
```

## 🎨 Component Architecture

### Scene
Contains the map, background, environment, and trains. Renders sky, ground, and railway tracks.

### Train
Composed of multiple wagons. Handles direction (reverses wagon order when going left) and displays train info.

### Wagon
Individual train car. Supports types:
- `head` - Locomotive
- `powered` - Motorized car
- `unpowered` - Passive car
- `emu-powered` - EMU with motor
- `emu-unpowered` - EMU trailer

### Environment
Manages weather, time of day, and location markers. Renders animated effects for rain, snow, and fog.

### Controls
User interface for train control:
- **Speed Slider** - Primary control for train speed
- **Direction Toggle** - Switch movement direction
- **Doors Toggle** - Open/close doors

## 🔧 Creating Custom Trains

Add train configurations in `src/data/train-configs.ts`:

```typescript
export const MY_TRAIN: TrainConfig = {
  id: 'my-train-1',
  name: 'Express 2000',
  maxSpeed: 130,
  acceleration: 0.8,
  wagons: [
    { id: 'head', type: 'head', image: '/path/to/head.gif', length: 120 },
    { id: 'wagon-1', type: 'powered', image: '/path/to/wagon.gif', length: 120 },
    // ... more wagons
  ]
};
```

## 📚 Documentation

- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Detailed component design and architecture
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - Implementation details and completion checklist

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite 5** - Build tool and dev server
- **CSS3** - Styling and animations
- **ESLint** - Code linting

## 🎯 Key Technologies

- React Hooks (`useState`, `useEffect`, `useCallback`)
- Custom hooks for control logic
- CSS animations and transitions
- TypeScript strict mode
- Component composition patterns

## 🖼️ Assets

Train sprites from Opaku Train Kit located in `/public/trains/`. Supports both door-closed and door-open sprite variants.

## 🔮 Future Enhancements

- Multiple trains on the same track
- Track switching and routing
- Collision detection
- Sound effects
- More weather types
- Train coupling/decoupling
- Curved tracks and slopes
- Save/load configurations

## 📝 Credits

Train sprites by Opaku Train Kit (Hong Kong KCR SP1900 series)

## 📄 License

This project uses Vite + React template. See individual licenses for dependencies.

---

Built with ❤️ using React, TypeScript, and Vite
