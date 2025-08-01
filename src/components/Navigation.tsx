import React from "react";
import { NavigationProps } from "../types/types";
import './navigation.scss'

export const Navigation: React.FC<NavigationProps> = ({
    currentEvent,
    numberOfEvents,
    getTotal,
    loadPrev,
    loadNext
}) => {
    return ( 
    <div className="historic-dates__navigation navigation">
      <p className="navigation__total">{getTotal()}</p>
      <div className="navigation__buttons control-buttons">
        <button
          className="control-buttons__default control-buttons__prev"
          onClick={loadPrev}
          disabled={currentEvent === 0}
        />
        <button
          className="control-buttons__default control-buttons__next"
          onClick={loadNext}
          disabled={currentEvent === numberOfEvents - 1}
        />
      </div>
    </div>
)}