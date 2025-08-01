
export interface EventItem {
  date: string;
  [key: string]: any;
}

export interface HistoricItem {
  events: EventItem[];
  [key: string]: any;
}

export interface NavigationProps {
  currentEvent: number;
  numberOfEvents: number;
  getTotal: () => string;
  loadPrev: () => void;
  loadNext: () => void;
}

export interface DateRangeProps {
  startDate: number;
  endDate: number;
  startDateRef: React.RefObject<HTMLParagraphElement>;
  endDateRef: React.RefObject<HTMLParagraphElement>;
}

export interface SpinnerProps {
  currentEvent: number;
  numberOfEvents: number;
  angle: number;
  timeOfRotation: number;
  mainCircleRef: React.RefObject<HTMLDivElement>;
  loadThis: (index: number) => void;
  historicDates: HistoricItem[];
}

export interface SliderProps {
  currentEvent: number;
  historicDates: HistoricItem[];
  sliderRef: React.RefObject<HTMLDivElement>;
}

