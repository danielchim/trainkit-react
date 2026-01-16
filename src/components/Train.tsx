import { TrainConfig, TrainState } from '../types/train.types';
import { Wagon } from './Wagon';
import '../styles/Train.css';

interface TrainProps {
  config: TrainConfig;
  state: TrainState;
}

export const Train = ({ config, state }: TrainProps) => {
  const wagons = state.direction === 'left' 
    ? [...config.wagons].reverse() 
    : config.wagons;

  return (
    <div 
      className="train"
      style={{
        transform: `translate(${state.position.x}px, ${state.position.y}px) ${
          state.direction === 'left' ? 'scaleX(-1)' : ''
        }`,
      }}
    >
      <div className="train__wagons">
        {wagons.map((wagon) => (
          <Wagon 
            key={wagon.id} 
            wagon={wagon} 
            doorsOpen={state.doorsOpen}
          />
        ))}
      </div>
      <div className="train__info">
        <div className="train__name">{config.name}</div>
        <div className="train__speed">{Math.round(state.speed)} km/h</div>
      </div>
    </div>
  );
};
