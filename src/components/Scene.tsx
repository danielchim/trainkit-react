import { ReactNode } from 'react';
import { EnvironmentConfig } from '../types/train.types';
import { Environment } from './Environment';
import '../styles/Scene.css';

interface SceneProps {
  environment: EnvironmentConfig;
  children: ReactNode;
}

export const Scene = ({ environment, children }: SceneProps) => {
  return (
    <div className="scene">
      <div className="scene__background">
        <div className="scene__sky" />
        <div className="scene__ground" />
        <div className="scene__track" />
      </div>
      
      <Environment config={environment} />
      
      <div className="scene__content">
        {children}
      </div>
    </div>
  );
};
