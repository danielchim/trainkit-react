import { EnvironmentConfig } from '../types/train.types';
import '../styles/Environment.css';

interface EnvironmentProps {
  config: EnvironmentConfig;
}

export const Environment = ({ config }: EnvironmentProps) => {
  const getEnvironmentClass = () => {
    const classes = ['environment'];
    
    if (config.state.includes('tunnel')) {
      classes.push('environment--tunnel');
    }
    if (config.state.includes('station')) {
      classes.push('environment--station');
    }
    if (config.state.includes('terminus')) {
      classes.push('environment--terminus');
    }
    
    switch (config.weather) {
      case 'rain':
        classes.push('environment--rain');
        break;
      case 'snow':
        classes.push('environment--snow');
        break;
      case 'fog':
        classes.push('environment--fog');
        break;
    }
    
    if (config.state === 'night') {
      classes.push('environment--night');
    } else if (config.state === 'dawn' || config.state === 'dusk') {
      classes.push('environment--twilight');
    }
    
    return classes.join(' ');
  };

  const renderWeatherEffects = () => {
    if (config.weather === 'rain') {
      return (
        <div className="weather-effect weather-effect--rain">
          {Array.from({ length: 50 }).map((_, i) => (
            <div key={i} className="raindrop" style={{ left: `${(i * 2) % 100}%`, animationDelay: `${Math.random() * 2}s` }} />
          ))}
        </div>
      );
    }
    
    if (config.weather === 'snow') {
      return (
        <div className="weather-effect weather-effect--snow">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="snowflake" style={{ left: `${(i * 3.3) % 100}%`, animationDelay: `${Math.random() * 3}s` }} />
          ))}
        </div>
      );
    }
    
    return null;
  };

  return (
    <div className={getEnvironmentClass()}>
      {renderWeatherEffects()}
      {config.state === 'station' && (
        <div className="station-platform">
          <div className="platform-sign">STATION</div>
        </div>
      )}
      {config.state === 'terminus' && (
        <div className="terminus-marker">
          <div className="terminus-sign">TERMINUS</div>
        </div>
      )}
    </div>
  );
};
