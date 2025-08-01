import React from 'react';
import { SpinnerProps } from '../types/types';
import './spinner.scss'

export const Spinner: React.FC<SpinnerProps> = ({
  currentEvent,
  numberOfEvents,
  angle,
  timeOfRotation,
  mainCircleRef,
  loadThis,
  historicDates,
}) => {
  return (
    <div className="historic-dates__spinner spinner">
      <div
        ref={mainCircleRef}
        className="spinner__main-circle"
        style={
          {
            "--count": numberOfEvents,
            "--angle": `${angle}deg`,
            "--time": `${timeOfRotation}ms`,
            "--delay": `${timeOfRotation + 300}ms`,
          } as React.CSSProperties
        }
      >
        {historicDates.map((item, index) => (
          <div
            key={index}
            className={`spinner__shoulder ${currentEvent === index ? 'spinner__shoulder_active' : ''}`}
            style={{ "--i": index + 1 } as React.CSSProperties}
            onClick={() => loadThis(index)}
          >
            <div className="spinner__circle-area">
              <p className="spinner__circle">
                {index + 1}
                <span className="spinner__title">{item.title}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
