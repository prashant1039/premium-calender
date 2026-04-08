"use client";

import { useState } from "react";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  addMonths,
  subMonths,
} from "date-fns";
import DayCell from "./DayCell";

export default function Calendar({ setSelectedKey }: any) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [startDate, setStartDate] = useState<any>(null);
  const [endDate, setEndDate] = useState<any>(null);

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const handleClick = (date: Date) => {
    if (!startDate) setStartDate(date);
    else if (!endDate) {
      setEndDate(date);
      setSelectedKey(`${format(startDate, "yyyy-MM-dd")}_to_${format(date, "yyyy-MM-dd")}`);
    } else {
      setStartDate(date);
      setEndDate(null);
    }
  };

  const isInRange = (date: Date) =>
    startDate && endDate && date >= startDate && date <= endDate;

  return (
    <div className="p-4 backdrop-blur-xl bg-white/5 rounded-2xl m-4">
      <div className="flex justify-between items-center mb-4">
        <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>◀</button>
        <h2 className="text-xl font-bold">{format(currentMonth, "MMMM yyyy")}</h2>
        <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>▶</button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => (
          <DayCell
            key={day.toString()}
            date={day}
            onClick={handleClick}
            isSelected={
              day.toDateString() === startDate?.toDateString() ||
              day.toDateString() === endDate?.toDateString()
            }
            isInRange={isInRange(day)}
          />
        ))}
      </div>
    </div>
  );
}
