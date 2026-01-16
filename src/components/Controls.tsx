import '../styles/Controls.css';

interface ControlsProps {
  speed: number;
  maxSpeed: number;
  onSpeedChange: (speed: number) => void;
  onDirectionToggle: () => void;
  onDoorsToggle: () => void;
  direction: 'left' | 'right';
  doorsOpen: boolean;
}

export const Controls = ({
  speed,
  maxSpeed,
  onSpeedChange,
  onDirectionToggle,
  onDoorsToggle,
  direction,
  doorsOpen,
}: ControlsProps) => {
  return (
    <div className="controls">
      <div className="controls__section">
        <label className="controls__label">
          Speed Control
          <span className="controls__value">{Math.round(speed)} km/h</span>
        </label>
        <input
          type="range"
          min="0"
          max={maxSpeed}
          step="1"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className="controls__slider"
        />
        <div className="controls__markers">
          <span>0</span>
          <span>{Math.round(maxSpeed / 2)}</span>
          <span>{maxSpeed}</span>
        </div>
      </div>

      <div className="controls__buttons">
        <button 
          className="controls__button"
          onClick={onDirectionToggle}
        >
          Direction: {direction === 'right' ? '→' : '←'}
        </button>
        
        <button 
          className={`controls__button ${doorsOpen ? 'controls__button--active' : ''}`}
          onClick={onDoorsToggle}
        >
          Doors: {doorsOpen ? 'Open' : 'Closed'}
        </button>
      </div>
    </div>
  );
};
