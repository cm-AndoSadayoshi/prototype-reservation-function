"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const timeSlots = [
  { time: "10:00", available: true },
  { time: "11:00", available: true },
  { time: "12:00", available: false },
  { time: "13:00", available: true },
  { time: "14:00", available: true },
  { time: "15:00", available: false },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
  { time: "18:00", available: true },
  { time: "19:00", available: true },
];

interface DatetimeContentProps {
  basePath: string;
}

export function DatetimeContent({ basePath }: DatetimeContentProps) {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(currentMonth);
  const today = new Date();

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const isSelectable = selectedDate !== null && selectedTime !== null;

  return (
    <div className="min-h-full bg-gray-50">
      {/* ヘッダー */}
      <div className="bg-white border-b px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href={`${basePath}/home`} className="p-1 hover:bg-gray-100 rounded-full">
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </Link>
          <h1 className="font-bold text-gray-800">日時を選択</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* カレンダー */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4"
        >
          {/* 月選択 */}
          <div className="flex items-center justify-between mb-4">
            <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-full">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <span className="font-bold text-gray-800">
              {currentMonth.getFullYear()}年 {currentMonth.getMonth() + 1}月
            </span>
            <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-full">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* 曜日 */}
          <div className="grid grid-cols-7 mb-2">
            {["日", "月", "火", "水", "木", "金", "土"].map((day, i) => (
              <div
                key={day}
                className={cn(
                  "text-center text-xs font-medium py-2",
                  i === 0 && "text-red-500",
                  i === 6 && "text-blue-500",
                  i !== 0 && i !== 6 && "text-gray-500"
                )}
              >
                {day}
              </div>
            ))}
          </div>

          {/* 日付 */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isToday =
                today.getDate() === day &&
                today.getMonth() === currentMonth.getMonth() &&
                today.getFullYear() === currentMonth.getFullYear();
              const isPast =
                currentMonth.getMonth() === today.getMonth() &&
                currentMonth.getFullYear() === today.getFullYear() &&
                day < today.getDate();
              const isSelected = selectedDate === day;
              const dayOfWeek = (firstDay + i) % 7;
              const isTuesday = dayOfWeek === 2;

              return (
                <motion.button
                  key={day}
                  whileTap={{ scale: isPast || isTuesday ? 1 : 0.95 }}
                  onClick={() => {
                    if (!isPast && !isTuesday) {
                      setSelectedDate(day);
                      setSelectedTime(null);
                    }
                  }}
                  disabled={isPast || isTuesday}
                  className={cn(
                    "aspect-square flex items-center justify-center rounded-full text-sm font-medium transition-colors",
                    isSelected && "bg-[#06C755] text-white",
                    !isSelected && isToday && "border-2 border-[#06C755] text-[#06C755]",
                    !isSelected && !isToday && !isPast && !isTuesday && "text-gray-700 hover:bg-gray-100",
                    (isPast || isTuesday) && "text-gray-300 cursor-not-allowed"
                  )}
                >
                  {day}
                </motion.button>
              );
            })}
          </div>
          <p className="text-xs text-gray-400 mt-3 text-center">火曜日は定休日です</p>
        </motion.div>

        {/* 時間選択 */}
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4"
          >
            <h2 className="font-bold text-gray-800 mb-3">
              {currentMonth.getMonth() + 1}月{selectedDate}日の空き時間
            </h2>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots.map((slot) => (
                <motion.button
                  key={slot.time}
                  whileTap={{ scale: slot.available ? 0.95 : 1 }}
                  onClick={() => slot.available && setSelectedTime(slot.time)}
                  disabled={!slot.available}
                  className={cn(
                    "py-2 rounded-lg text-sm font-medium transition-colors",
                    selectedTime === slot.time && "bg-[#06C755] text-white",
                    selectedTime !== slot.time && slot.available && "bg-gray-100 text-gray-700 hover:bg-gray-200",
                    !slot.available && "bg-gray-50 text-gray-300 line-through cursor-not-allowed"
                  )}
                >
                  {slot.time}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* 選択内容 */}
        {isSelectable && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#06C755]/10 rounded-xl p-4"
          >
            <p className="text-sm text-[#06C755] font-medium">
              {currentMonth.getFullYear()}年{currentMonth.getMonth() + 1}月{selectedDate}日 {selectedTime}〜
            </p>
          </motion.div>
        )}
      </div>

      {/* フッターボタン */}
      <div className="sticky bottom-0 bg-white border-t p-4">
        <Link href={isSelectable ? `${basePath}/menu` : "#"}>
          <Button size="lg" disabled={!isSelectable}>
            次へ進む
          </Button>
        </Link>
      </div>
    </div>
  );
}
