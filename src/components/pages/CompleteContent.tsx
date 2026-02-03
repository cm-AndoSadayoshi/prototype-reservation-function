"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Calendar, Clock, Scissors, User, Bell, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const reservationData = {
  reservationNumber: "R-2024011500123",
  date: "2024年1月15日(月)",
  time: "14:00〜",
  menu: "カット + カラー",
  duration: "120分",
  staff: "山田 花子",
  price: 9900,
};

interface CompleteContentProps {
  basePath: string;
}

export function CompleteContent({ basePath }: CompleteContentProps) {
  return (
    <div className="min-h-full bg-gradient-to-b from-[#06C755]/10 to-white">
      <div className="p-4 space-y-6 pb-32">
        {/* 完了アニメーション */}
        <div className="pt-8 flex flex-col items-center">
          {/* リップルエフェクト */}
          <div className="relative flex items-center justify-center mb-6">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-24 h-24 rounded-full bg-[#06C755]/20"
                animate={{
                  scale: [1, 2, 2],
                  opacity: [0.4, 0.1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.6,
                }}
              />
            ))}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: 0.2,
              }}
              className="relative w-20 h-20 bg-gradient-to-br from-[#06C755] to-[#4ADE80] rounded-full flex items-center justify-center shadow-lg"
            >
              <Check className="w-10 h-10 text-white" strokeWidth={3} />
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-2xl font-bold text-gray-800 mb-2"
          >
            予約が完了しました
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-gray-500 text-sm"
          >
            ご予約ありがとうございます
          </motion.p>
        </div>

        {/* 予約番号 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-[#06C755] text-white text-center">
            <p className="text-sm text-white/80 mb-1">予約番号</p>
            <p className="text-xl font-bold tracking-wider">{reservationData.reservationNumber}</p>
          </Card>
        </motion.div>

        {/* 予約サマリー */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card>
            <h2 className="font-bold text-gray-800 mb-4">予約内容</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-[#06C755]" />
                <div>
                  <p className="text-sm text-gray-500">日時</p>
                  <p className="font-medium text-gray-800">
                    {reservationData.date} {reservationData.time}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Scissors className="w-5 h-5 text-[#06C755]" />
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
                <User className="w-5 h-5 text-[#06C755]" />
                <div>
                  <p className="text-sm text-gray-500">担当</p>
                  <p className="font-medium text-gray-800">{reservationData.staff}</p>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-3 mt-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">お支払い金額</span>
                  <span className="text-xl font-bold text-gray-900">
                    ¥{reservationData.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* リマインド通知案内 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card className="bg-blue-50 border-blue-100">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-blue-800">リマインド通知</p>
                <p className="text-sm text-blue-700 mt-1">
                  予約日の前日にLINEで通知をお送りします。
                  予約のお忘れを防ぎます。
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* フッターボタン */}
      <div className="sticky bottom-0 bg-white border-t p-4 space-y-2">
        <Link href={`${basePath}/reminder`}>
          <Button size="lg" variant="outline">
            <Bell className="w-5 h-5" />
            リマインド通知を確認
          </Button>
        </Link>
        <Link href={`${basePath}/home`}>
          <Button size="lg" variant="ghost">
            <Home className="w-5 h-5" />
            ホームに戻る
          </Button>
        </Link>
      </div>
    </div>
  );
}
