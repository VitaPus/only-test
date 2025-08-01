import React from "react";
import { DateRangeProps } from "../types/types";
import './dateRange.scss'

export const DateRange: React.FC<DateRangeProps> = ({
    startDate,
    endDate,
    startDateRef,
    endDateRef,
}) => (
    <div className="historic-dates__range range">
    <p className="range_start" ref={startDateRef}>{startDate}</p>
    <p className="range_end" ref={endDateRef}>{endDate}</p>
  </div>
)