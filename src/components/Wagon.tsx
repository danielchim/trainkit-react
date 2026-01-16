import { WagonConfig } from '../types/train.types';
import '../styles/Wagon.css';

interface WagonProps {
  wagon: WagonConfig;
  doorsOpen?: boolean;
}

export const Wagon = ({ wagon, doorsOpen = false }: WagonProps) => {
  const wagonImage = doorsOpen && wagon.image.includes('DoorClose')
    ? wagon.image.replace('DoorClose', 'DoorOpen').replace('.gif', 'a.gif')
    : wagon.image;

  return (
    <div 
      className={`wagon wagon--${wagon.type}`}
      style={{ 
        width: `${wagon.length}px`,
      }}
    >
      <img 
        src={wagonImage} 
        alt={`${wagon.type} wagon`}
        className="wagon__image"
      />
      <div className="wagon__type-indicator">{wagon.type}</div>
    </div>
  );
};
