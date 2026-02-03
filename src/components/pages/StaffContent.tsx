"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, Check, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const staffList = [
  {
    id: "none",
    name: "指名なし",
    role: "",
    specialty: "空いているスタッフが担当します",
    isNoPreference: true,
  },
  {
    id: "1",
    name: "山田 花子",
    role: "店長",
    specialty: "カット・カラー",
    isNoPreference: false,
  },
  {
    id: "2",
    name: "佐藤 太郎",
    role: "スタイリスト",
    specialty: "メンズカット・パーマ",
    isNoPreference: false,
  },
  {
    id: "3",
    name: "鈴木 美咲",
    role: "スタイリスト",
    specialty: "カラー・トリートメント",
    isNoPreference: false,
  },
  {
    id: "4",
    name: "田中 健一",
    role: "ジュニアスタイリスト",
    specialty: "カット",
    isNoPreference: false,
  },
];

interface StaffContentProps {
  basePath: string;
}

export function StaffContent({ basePath }: StaffContentProps) {
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null);

  const isSelectable = selectedStaff !== null;

  return (
    <div className="min-h-full bg-gray-50">
      {/* ヘッダー */}
      <div className="bg-white border-b px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href={`${basePath}/menu`} className="p-1 hover:bg-gray-100 rounded-full">
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </Link>
          <h1 className="font-bold text-gray-800">スタッフを選択</h1>
        </div>
      </div>

      {/* スタッフ一覧 */}
      <div className="p-4 space-y-3 pb-24">
        {staffList.map((staff, index) => (
          <motion.div
            key={staff.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedStaff(staff.id)}
            className={cn(
              "bg-white rounded-2xl shadow-sm border-2 p-4 cursor-pointer transition-all",
              selectedStaff === staff.id
                ? "border-[#06C755] bg-[#06C755]/5"
                : "border-transparent hover:border-gray-200",
              staff.isNoPreference && "bg-gray-50"
            )}
          >
            <div className="flex items-center gap-4">
              {/* アバター */}
              <div
                className={cn(
                  "w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0",
                  staff.isNoPreference ? "bg-gray-200" : "bg-gradient-to-br from-[#06C755] to-[#4ADE80]"
                )}
              >
                <User className={cn("w-7 h-7", staff.isNoPreference ? "text-gray-400" : "text-white")} />
              </div>

              {/* 情報 */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-gray-800">{staff.name}</h3>
                  {staff.role && (
                    <Badge variant={staff.role === "店長" ? "success" : "default"} size="sm">
                      {staff.role}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-500">{staff.specialty}</p>
              </div>

              {/* チェックマーク */}
              <div
                className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors flex-shrink-0",
                  selectedStaff === staff.id
                    ? "bg-[#06C755] border-[#06C755]"
                    : "border-gray-300"
                )}
              >
                {selectedStaff === staff.id && <Check className="w-4 h-4 text-white" />}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* フッターボタン */}
      <div className="sticky bottom-0 bg-white border-t p-4">
        <Link href={isSelectable ? `${basePath}/confirm` : "#"}>
          <Button size="lg" disabled={!isSelectable}>
            次へ進む
          </Button>
        </Link>
      </div>
    </div>
  );
}
