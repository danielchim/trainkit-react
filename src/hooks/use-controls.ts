import { useState, useEffect, useCallback } from 'react';
import { TrainState } from '../types/train.types';

interface UseControlsProps {
  initialSpeed?: number;
  maxSpeed: number;
  acceleration?: number;
}

export const useControls = ({
  initialSpeed = 0,
  maxSpeed,
  acceleration = 1,
}: UseControlsProps) => {
  const [targetSpeed, setTargetSpeed] = useState(initialSpeed);
  const [currentSpeed, setCurrentSpeed] = useState(initialSpeed);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [doorsOpen, setDoorsOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSpeed((prev) => {
        if (Math.abs(prev - targetSpeed) < acceleration) {
          return targetSpeed;
        }
        return prev < targetSpeed
          ? prev + acceleration
          : prev - acceleration;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [targetSpeed, acceleration]);

  const handleSpeedChange = useCallback((speed: number) => {
    setTargetSpeed(Math.max(0, Math.min(speed, maxSpeed)));
  }, [maxSpeed]);

  const toggleDirection = useCallback(() => {
    setDirection((prev) => (prev === 'left' ? 'right' : 'left'));
  }, []);

  const toggleDoors = useCallback(() => {
    setDoorsOpen((prev) => !prev);
  }, []);

  const updateTrainState = useCallback(
    (prevState: TrainState): TrainState => {
      const speed = currentSpeed;
      const movementDelta = speed * 0.1;
      const newX =
        direction === 'right'
          ? prevState.position.x + movementDelta
          : prevState.position.x - movementDelta;

      return {
        ...prevState,
        position: {
          x: newX,
          y: prevState.position.y,
        },
        speed,
        direction,
        doorsOpen,
      };
    },
    [currentSpeed, direction, doorsOpen]
  );

  return {
    speed: currentSpeed,
    targetSpeed,
    direction,
    doorsOpen,
    handleSpeedChange,
    toggleDirection,
    toggleDoors,
    updateTrainState,
  };
};
