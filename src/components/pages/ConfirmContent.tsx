"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, Calendar, Clock, Scissors, User, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const reservationData = {
  date: "2024年1月15日(月)",
  time: "14:00〜",
  menu: "カット + カラー",
  duration: "120分",
  staff: "山田 花子",
  price: 9900,
};

interface ConfirmContentProps {
  basePath: string;
}

export function ConfirmContent({ basePath }: ConfirmContentProps) {
  return (
    <div className="min-h-full bg-gray-50">
      {/* ヘッダー */}
      <div className="bg-white border-b px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href={`${basePath}/staff`} className="p-1 hover:bg-gray-100 rounded-full">
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </Link>
          <h1 className="font-bold text-gray-800">予約内容の確認</h1>
        </div>
      </div>

      <div className="p-4 space-y-4 pb-32">
        {/* 予約サマリー */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <h2 className="font-bold text-gray-800 mb-4">ご予約内容</h2>
            <div className="space-y-4">
              {/* 日時 */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#06C755]/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-[#06C755]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500">日時</p>
                  <p className="font-medium text-gray-800">{reservationData.date}</p>
                  <p className="text-sm text-gray-600">{reservationData.time}</p>
                </div>
                <Link href={`${basePath}/datetime`} className="text-sm text-[#06C755] font-medium">
                  変更
                </Link>
              </div>

              <div className="border-t border-gray-100" />

              {/* メニュー */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#06C755]/10 flex items-center justify-center flex-shrink-0">
                  <Scissors className="w-5 h-5 text-[#06C755]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500">メニュー</p>
                  <p className="font-medium text-gray-800">{reservationData.menu}</p>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {reservationData.duration}
                  </p>
                </div>
                <Link href={`${basePath}/menu`} className="text-sm text-[#06C755] font-medium">
                  変更
                </Link>
              </div>

              <div className="border-t border-gray-100" />

              {/* スタッフ */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#06C755]/10 flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-[#06C755]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500">担当スタッフ</p>
                  <p className="font-medium text-gray-800">{reservationData.staff}</p>
                </div>
                <Link href={`${basePath}/staff`} className="text-sm text-[#06C755] font-medium">
                  変更
                </Link>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* 料金 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#06C755]/10 flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-5 h-5 text-[#06C755]" />
              </div>
              <h2 className="font-bold text-gray-800">お支払い金額</h2>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">合計金額(税込)</span>
                <span className="text-2xl font-bold text-gray-900">
                  ¥{reservationData.price.toLocaleString()}
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3">
              ※ お支払いは当日、店頭にてお願いいたします
            </p>
          </Card>
        </motion.div>

        {/* 注意事項 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-yellow-50 border-yellow-100">
            <h3 className="font-bold text-yellow-800 mb-2">ご注意ください</h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>・ キャンセルは予約日の前日までにお願いします</li>
              <li>・ 10分以上の遅刻はキャンセル扱いとなります</li>
              <li>・ 予約時間の5分前にお越しください</li>
            </ul>
          </Card>
        </motion.div>
      </div>

      {/* フッターボタン */}
      <div className="sticky bottom-0 bg-white border-t p-4">
        <Link href={`${basePath}/complete`}>
          <Button size="lg">
            予約を確定する
          </Button>
        </Link>
        <p className="text-xs text-center text-gray-400 mt-2">
          予約確定でリマインド通知が届きます
        </p>
      </div>
    </div>
  );
}
