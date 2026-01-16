import { useState, useEffect } from 'react';
import { Scene } from './components/Scene';
import { Train } from './components/Train';
import { Controls } from './components/Controls';
import { useControls } from './hooks/use-controls';
import { HK_KCR_SP_TRAIN } from './data/train-configs';
import { TrainState, EnvironmentConfig } from './types/train.types';
import './App.css';

function App() {
  const [trainState, setTrainState] = useState<TrainState>({
    id: HK_KCR_SP_TRAIN.id,
    position: { x: 50, y: 180 },
    speed: 0,
    direction: 'right',
    doorsOpen: false,
  });

  const [environment, setEnvironment] = useState<EnvironmentConfig>({
    state: 'normal',
    timeOfDay: 12,
    weather: 'clear',
  });

  const controls = useControls({
    initialSpeed: 0,
    maxSpeed: HK_KCR_SP_TRAIN.maxSpeed,
    acceleration: HK_KCR_SP_TRAIN.acceleration,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTrainState((prev) => controls.updateTrainState(prev));
    }, 50);

    return () => clearInterval(interval);
  }, [controls]);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">🚂 2D Train Simulator</h1>
        <p className="app__subtitle">Control your train through different environments</p>
      </header>

      <div className="app__scene-container">
        <Scene environment={environment}>
          <Train config={HK_KCR_SP_TRAIN} state={trainState} />
        </Scene>
      </div>

      <div className="app__controls-container">
        <Controls
          speed={controls.speed}
          maxSpeed={HK_KCR_SP_TRAIN.maxSpeed}
          onSpeedChange={controls.handleSpeedChange}
          onDirectionToggle={controls.toggleDirection}
          onDoorsToggle={controls.toggleDoors}
          direction={controls.direction}
          doorsOpen={controls.doorsOpen}
        />
      </div>

      <div className="app__environment-controls">
        <h3 className="app__section-title">Environment</h3>
        <div className="app__button-group">
          <button onClick={() => setEnvironment({ ...environment, state: 'normal' })}>
            Normal
          </button>
          <button onClick={() => setEnvironment({ ...environment, state: 'tunnel' })}>
            Tunnel
          </button>
          <button onClick={() => setEnvironment({ ...environment, state: 'station' })}>
            Station
          </button>
          <button onClick={() => setEnvironment({ ...environment, state: 'terminus' })}>
            Terminus
          </button>
        </div>

        <h3 className="app__section-title">Weather</h3>
        <div className="app__button-group">
          <button onClick={() => setEnvironment({ ...environment, weather: 'clear' })}>
            Clear
          </button>
          <button onClick={() => setEnvironment({ ...environment, weather: 'rain' })}>
            Rain
          </button>
          <button onClick={() => setEnvironment({ ...environment, weather: 'snow' })}>
            Snow
          </button>
          <button onClick={() => setEnvironment({ ...environment, weather: 'fog' })}>
            Fog
          </button>
        </div>

        <h3 className="app__section-title">Time of Day</h3>
        <div className="app__button-group">
          <button onClick={() => setEnvironment({ ...environment, state: 'day' })}>
            Day
          </button>
          <button onClick={() => setEnvironment({ ...environment, state: 'dawn' })}>
            Dawn
          </button>
          <button onClick={() => setEnvironment({ ...environment, state: 'dusk' })}>
            Dusk
          </button>
          <button onClick={() => setEnvironment({ ...environment, state: 'night' })}>
            Night
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
