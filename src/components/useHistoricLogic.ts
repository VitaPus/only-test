import { useEffect, useRef, useState, RefObject } from "react";
import { historicDates } from "../constants/historic-dates";
import gsap from "gsap";

export function useHistoricLogic() {
  const numberOfEvents = historicDates.length;
  const angleBetweenDots = 360 / numberOfEvents;
  const defaultTime = 300;

  const [angle, setAngle] = useState(angleBetweenDots);
  const [currentEvent, setCurrentEvent] = useState(0);
  const [timeOfRotation, setTimeOfRotation] = useState(defaultTime);
  const [startDate, setStartDate] = useState(
    Number(historicDates[0].events[0].date)
  );
  const [endDate, setEndDate] = useState(
    Number(historicDates[0].events.at(-1)?.date ?? 0)
  );

  const sliderRef = useRef<HTMLDivElement>(null) as RefObject<HTMLDivElement>;
  const mainCircleRef = useRef<HTMLDivElement>(null) as RefObject<HTMLDivElement>;
  const startDateRef = useRef<HTMLParagraphElement>(null) as RefObject<HTMLParagraphElement>;;
  const endDateRef = useRef<HTMLParagraphElement>(null) as RefObject<HTMLParagraphElement>;;

  useEffect(() => {
    const timer = setTimeout(() => {
      sliderRef.current?.classList.add("slider_show");
    }, 300);

    return () => clearTimeout(timer);
  }, [currentEvent]);

  const getTotal = () =>
    `${String(currentEvent + 1).padStart(2, "0")}/${String(
      numberOfEvents
    ).padStart(2, "0")}`;

  const fadeId = (fn: () => void) => {
    sliderRef.current?.classList.remove("slider_show");
    setTimeout(() => fn(), 300);
  };

  const animateDatesRange = (index: number) => {
    const newStart = Number(historicDates[index].events[0].date);
    const newEnd = Number(historicDates[index].events.at(-1)?.date ?? 0);
    const animationTime = (timeOfRotation + 300) / 1000;

    if (startDateRef.current) {
      gsap.to(startDateRef.current, {
        duration: animationTime,
        textContent: newStart,
        roundProps: "textContent",
        ease: "none",
        onUpdate: () => setStartDate(newStart),
      });
    }

    if (endDateRef.current) {
      gsap.to(endDateRef.current, {
        duration: animationTime,
        textContent: newEnd,
        roundProps: "textContent",
        ease: "none",
        onUpdate: () => setEndDate(newEnd),
      });
    }
  };

  const loadThis = (index: number) => {
    if (index < 0 || index >= numberOfEvents) return;

    animateDatesRange(index);

    const children = mainCircleRef.current?.children;
    if (children) {
      Array.from(children).forEach(child =>
        child.classList.remove("spinner__shoulder_active")
      );
      children[index]?.classList.add("spinner__shoulder_active");
    }

    setTimeOfRotation(Math.abs(currentEvent - index) * defaultTime);
    setTimeout(() => setAngle(angleBetweenDots - index * angleBetweenDots), 300);
    fadeId(() => setCurrentEvent(index));
  };

  const loadNext = () => {
    if (currentEvent < numberOfEvents - 1) loadThis(currentEvent + 1);
  };

  const loadPrev = () => {
    if (currentEvent > 0) loadThis(currentEvent - 1);
  };

  return {
    sliderRef,
    mainCircleRef,
    startDateRef,
    endDateRef,
    angle,
    currentEvent,
    timeOfRotation,
    startDate,
    endDate,
    loadThis,
    loadNext,
    loadPrev,
    getTotal,
    numberOfEvents,
    historicDates,
  };
}
