"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Phone, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface HomeContentProps {
  basePath: string;
}

export function HomeContent({ basePath }: HomeContentProps) {
  return (
    <div className="min-h-full bg-gray-50">
      {/* ヘッダー */}
      <div className="bg-gradient-to-r from-[#06C755] to-[#4ADE80] text-white px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Scissors className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Beauty Salon DEMO</h1>
              <p className="text-sm text-white/80">ビューティーサロン デモ</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* メインコンテンツ */}
      <div className="p-4 space-y-4">
        {/* 予約ボタン */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Link href={`${basePath}/datetime`}>
            <Button size="lg" className="shadow-lg">
              <Calendar className="w-5 h-5" />
              予約する
            </Button>
          </Link>
        </motion.div>

        {/* お知らせ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-gradient-to-r from-[#06C755]/10 to-[#4ADE80]/10 border-[#06C755]/20">
            <p className="text-sm font-medium text-[#06C755]">
              LINEから最短5秒で予約完了!
            </p>
            <p className="text-xs text-gray-600 mt-1">
              アプリのダウンロードやログインは不要です
            </p>
          </Card>
        </motion.div>

        {/* 店舗情報 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <h2 className="font-bold text-gray-800 mb-3">店舗情報</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">営業時間</p>
                  <p className="text-sm text-gray-500">10:00 - 20:00(最終受付 19:00)</p>
                  <p className="text-xs text-gray-400">定休日: 毎週火曜日</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">住所</p>
                  <p className="text-sm text-gray-500">東京都渋谷区〇〇1-2-3</p>
                  <p className="text-xs text-gray-400">渋谷駅徒歩5分</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">電話番号</p>
                  <p className="text-sm text-gray-500">03-1234-5678</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* メニュー一覧プレビュー */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <h2 className="font-bold text-gray-800 mb-3">人気メニュー</h2>
            <div className="space-y-2">
              {[
                { name: "カット", price: "¥4,400", time: "60分" },
                { name: "カット + カラー", price: "¥9,900", time: "120分" },
                { name: "カット + パーマ", price: "¥12,100", time: "150分" },
              ].map((menu, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                >
                  <span className="text-sm text-gray-700">{menu.name}</span>
                  <div className="text-right">
                    <span className="text-sm font-medium text-gray-900">{menu.price}</span>
                    <span className="text-xs text-gray-400 ml-2">({menu.time})</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* フローティングボタン */}
      <div className="sticky bottom-4 px-4 pb-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Link href={`${basePath}/datetime`}>
            <Button size="lg" className="shadow-xl">
              <Calendar className="w-5 h-5" />
              今すぐ予約する
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
