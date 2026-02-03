"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, Bell, Calendar, Clock, MapPin, Scissors, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const reservationData = {
  reservationNumber: "R-2024011500123",
  date: "2024年1月15日(月)",
  time: "14:00〜",
  menu: "カット + カラー",
  duration: "120分",
  staff: "山田 花子",
  shopName: "Beauty Salon DEMO",
  address: "東京都渋谷区〇〇1-2-3",
};

interface ReminderContentProps {
  basePath: string;
}

export function ReminderContent({ basePath }: ReminderContentProps) {
  const [daysUntil, setDaysUntil] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setDaysUntil((prev) => (prev === 1 ? 0 : 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const isToday = daysUntil === 0;

  return (
    <div className="min-h-full bg-gray-100">
      {/* ヘッダー */}
      <div className="bg-white border-b px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href={`${basePath}/complete`} className="p-1 hover:bg-gray-100 rounded-full">
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </Link>
          <h1 className="font-bold text-gray-800">リマインド通知</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* LINE通知風カード */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="overflow-hidden p-0">
            {/* 通知ヘッダー */}
            <div className="bg-[#06C755] text-white px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <Scissors className="w-5 h-5 text-[#06C755]" />
                </div>
                <div className="flex-1">
                  <p className="font-bold">{reservationData.shopName}</p>
                  <p className="text-sm text-white/80">予約リマインド</p>
                </div>
                <Bell className="w-5 h-5 text-white/80" />
              </div>
            </div>

            {/* 通知本文 */}
            <div className="p-4">
              {/* カウントダウン */}
              <motion.div
                key={daysUntil}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                className="mb-4"
              >
                <div
                  className={`text-center py-4 rounded-xl ${
                    isToday ? "bg-red-50" : "bg-yellow-50"
                  }`}
                >
                  <motion.div
                    animate={isToday ? { scale: [1, 1.05, 1] } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Badge
                      variant={isToday ? "error" : "warning"}
                      className="text-lg px-4 py-2"
                    >
                      {isToday ? "本日のご予約です" : "明日のご予約です"}
                    </Badge>
                  </motion.div>
                </div>
              </motion.div>

              {/* 予約情報 */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">日時</p>
                    <p className="font-medium text-gray-800">
                      {reservationData.date} {reservationData.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Scissors className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">メニュー</p>
                    <p className="font-medium text-gray-800">
                      {reservationData.menu}
                      <span className="text-sm text-gray-500 ml-2">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {reservationData.duration}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">担当</p>
                    <p className="font-medium text-gray-800">{reservationData.staff}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">場所</p>
                    <p className="font-medium text-gray-800">{reservationData.address}</p>
                  </div>
                </div>
              </div>

              {/* 注意事項 */}
              <div className="mt-4 p-3 bg-gray-50 rounded-xl">
                <p className="text-xs text-gray-500">
                  ※ 予約時間の5分前までにお越しください
                  <br />
                  ※ キャンセルは前日までにご連絡ください
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* アクションボタン */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-2"
        >
          <Button size="lg">
            予約内容を確認する
          </Button>
          <Button size="lg" variant="outline">
            地図を開く
          </Button>
        </motion.div>

        {/* 説明 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-blue-50 border-blue-100">
            <p className="text-sm text-blue-700">
              このリマインド通知は予約日の前日にLINEで自動送信されます。
              無断キャンセルの防止と、お客様の来店忘れを防ぎます。
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
