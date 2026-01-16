# 2D Train Simulator Architecture

## Overview

This is a modular 2D train simulator built with React, TypeScript, and Vite. The application is broken down into reusable components that work together to create an interactive train simulation experience.

## Component Architecture

### Core Components

#### 1. **Scene** (`src/components/Scene.tsx`)
The main container that holds the entire simulation environment.
- **Responsibilities:**
  - Renders the background (sky, ground, tracks)
  - Hosts the Environment component
  - Contains all trains in the scene
- **Props:**
  - `environment`: EnvironmentConfig - controls weather and time of day
  - `children`: ReactNode - train components to render

#### 2. **Train** (`src/components/Train.tsx`)
Represents a complete train unit with multiple wagons.
- **Responsibilities:**
  - Manages wagon composition
  - Handles train direction (reverses wagon order when going left)
  - Displays train info (name, speed)
- **Props:**
  - `config`: TrainConfig - train specifications (max speed, wagons, etc.)
  - `state`: TrainState - current position, speed, direction, doors status

#### 3. **Wagon** (`src/components/Wagon.tsx`)
Individual train car component.
- **Responsibilities:**
  - Renders wagon sprite
  - Shows wagon type indicator
  - Handles door state (open/closed sprites)
- **Props:**
  - `wagon`: WagonConfig - wagon specifications
  - `doorsOpen`: boolean - whether doors are open
- **Types:**
  - `head` - Train head/locomotive
  - `powered` - Powered passenger car
  - `unpowered` - Unpowered passenger car
  - `emu-powered` - EMU powered unit
  - `emu-unpowered` - EMU unpowered unit

#### 4. **Environment** (`src/components/Environment.tsx`)
Handles environmental effects and conditions.
- **Responsibilities:**
  - Renders weather effects (rain, snow, fog)
  - Manages time of day lighting
  - Shows location markers (station, terminus)
- **States:**
  - `normal`, `tunnel`, `station`, `terminus`
  - Weather: `clear`, `rain`, `snow`, `fog`
  - Time: `day`, `night`, `dawn`, `dusk`

#### 5. **Controls** (`src/components/Controls.tsx`)
User interface for controlling the train.
- **Features:**
  - **Speed Slider** - Smooth speed control from 0 to max speed
  - **Direction Toggle** - Switch between left/right movement
  - **Doors Toggle** - Open/close train doors
- **Props:**
  - `speed`, `maxSpeed`, `onSpeedChange`
  - `direction`, `onDirectionToggle`
  - `doorsOpen`, `onDoorsToggle`

### Custom Hooks

#### **useControls** (`src/hooks/use-controls.ts`)
Manages train control state and physics.
- **Features:**
  - Smooth acceleration/deceleration
  - Speed limiting
  - Direction management
  - Train state updates
- **Parameters:**
  - `initialSpeed`: Starting speed (default: 0)
  - `maxSpeed`: Maximum train speed
  - `acceleration`: Acceleration rate
- **Returns:**
  - Control state (speed, direction, doorsOpen)
  - Control handlers (handleSpeedChange, toggleDirection, toggleDoors)
  - `updateTrainState`: Function to update train position

## Type System

### Core Types (`src/types/train.types.ts`)

```typescript
WagonType: 'head' | 'powered' | 'unpowered' | 'emu-powered' | 'emu-unpowered'

EnvironmentState: 'normal' | 'tunnel' | 'station' | 'terminus' | 
                  'rain' | 'snow' | 'fog' | 'day' | 'night' | 'dawn' | 'dusk'

WagonConfig: {
  id: string
  type: WagonType
  image: string (path to sprite)
  length: number (pixels)
}

TrainConfig: {
  id: string
  name: string
  wagons: WagonConfig[]
  maxSpeed: number (km/h)
  acceleration: number
}

TrainState: {
  id: string
  position: { x: number, y: number }
  speed: number
  direction: 'left' | 'right'
  doorsOpen: boolean
}
```

## Train Configurations

### Creating a New Train

Trains are defined in `src/data/train-configs.ts`. Example:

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

### Wagon Types Explained

1. **Head** - Locomotive/driver car (always at the front)
2. **Powered** - Has motors for propulsion
3. **Unpowered** - Passive passenger car
4. **EMU-Powered** - Electric Multiple Unit with motors
5. **EMU-Unpowered** - EMU trailer car

**EMU Trains:** Mix powered and unpowered units to create flexible consists.

## Environment System

### Weather Effects
- **Rain** - Animated raindrops falling
- **Snow** - Floating snowflakes
- **Fog** - Overlay with blur effect

### Time of Day
- **Day** - Bright, clear sky
- **Dawn/Dusk** - Orange/purple gradient
- **Night** - Dark blue overlay

### Locations
- **Station** - Blue platform marker
- **Terminus** - Red end-of-line marker
- **Tunnel** - Dark enclosed environment

## Animation & Physics

### Train Movement
- Position updated every 50ms
- Speed affects movement delta: `speed * 0.1` pixels per frame
- Smooth acceleration/deceleration based on target speed

### Direction Handling
- Right: Normal wagon order
- Left: Reversed wagon order + horizontal flip

### Door Animation
- Automatically switches between DoorClose/DoorOpen sprite sets
- Filename convention: `base.gif` → `basea.gif` for open doors

## Styling Architecture

Each component has its own CSS file in `src/styles/`:
- `Scene.css` - Background, tracks, layout
- `Train.css` - Train container, info display
- `Wagon.css` - Individual wagon styling
- `Environment.css` - Weather effects, overlays
- `Controls.css` - UI controls, sliders, buttons

## Future Enhancements

Potential additions:
- Multiple trains on the same scene
- Train switching/selection
- Save/load train configurations
- Track switching/routing
- Collision detection
- Sound effects
- More weather types (thunderstorm, hail)
- Seasons
- Day/night cycle automation
- Train coupling/decoupling
- Different track types (curves, slopes)
