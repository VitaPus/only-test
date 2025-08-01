import React from "react";
import { HistoricItem } from "../types/types";
import './eventDots.scss'

interface EventDotsProps {
  currentEvent: number;
  historicDates: HistoricItem[];
  loadThis: (index: number) => void;
}

export const EventDots: React.FC<EventDotsProps> = ({currentEvent, historicDates, loadThis}) => (
    <div className="event__control-buttons">
        {historicDates.map((_, index) => (
            <button
            key={index}
            className={`events__button ${currentEvent === index ? 'events__button_active' : '' }`}
            onClick={() => loadThis(index)}
            />
        ))}
    </div>
)