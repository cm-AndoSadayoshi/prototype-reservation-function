"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const menuCategories = ["すべて", "カット", "カラー", "パーマ", "トリートメント"];

const menuItems = [
  { id: "1", name: "カット", category: "カット", price: 4400, duration: 60, popular: true },
  { id: "2", name: "カット + シャンプー", category: "カット", price: 5500, duration: 75, popular: false },
  { id: "3", name: "カラー(リタッチ)", category: "カラー", price: 5500, duration: 90, popular: false },
  { id: "4", name: "カラー(フルカラー)", category: "カラー", price: 7700, duration: 120, popular: false },
  { id: "5", name: "カット + カラー", category: "カラー", price: 9900, duration: 120, popular: true },
  { id: "6", name: "パーマ", category: "パーマ", price: 8800, duration: 120, popular: false },
  { id: "7", name: "カット + パーマ", category: "パーマ", price: 12100, duration: 150, popular: true },
  { id: "8", name: "トリートメント", category: "トリートメント", price: 3300, duration: 30, popular: false },
];

interface MenuContentProps {
  basePath: string;
}

export function MenuContent({ basePath }: MenuContentProps) {
  const [selectedCategory, setSelectedCategory] = useState("すべて");
  const [selectedMenu, setSelectedMenu] = useState<string | null>(null);

  const filteredMenus =
    selectedCategory === "すべて"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  const isSelectable = selectedMenu !== null;

  return (
    <div className="min-h-full bg-gray-50">
      {/* ヘッダー */}
      <div className="bg-white border-b px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href={`${basePath}/datetime`} className="p-1 hover:bg-gray-100 rounded-full">
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </Link>
          <h1 className="font-bold text-gray-800">メニューを選択</h1>
        </div>
      </div>

      {/* カテゴリフィルター */}
      <div className="bg-white border-b px-4 py-3 overflow-x-auto">
        <div className="flex gap-2">
          {menuCategories.map((category) => (
            <motion.button
              key={category}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                selectedCategory === category
                  ? "bg-[#06C755] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </div>

      {/* メニュー一覧 */}
      <div className="p-4 space-y-3 pb-24">
        {filteredMenus.map((menu, index) => (
          <motion.div
            key={menu.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedMenu(menu.id)}
            className={cn(
              "bg-white rounded-2xl shadow-sm border-2 p-4 cursor-pointer transition-all",
              selectedMenu === menu.id
                ? "border-[#06C755] bg-[#06C755]/5"
                : "border-transparent hover:border-gray-200"
            )}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-gray-800">{menu.name}</h3>
                  {menu.popular && (
                    <Badge variant="success" size="sm">
                      人気
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {menu.duration}分
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-gray-900">
                  ¥{menu.price.toLocaleString()}
                </span>
                <div
                  className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                    selectedMenu === menu.id
                      ? "bg-[#06C755] border-[#06C755]"
                      : "border-gray-300"
                  )}
                >
                  {selectedMenu === menu.id && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* フッターボタン */}
      <div className="sticky bottom-0 bg-white border-t p-4">
        <Link href={isSelectable ? `${basePath}/staff` : "#"}>
          <Button size="lg" disabled={!isSelectable}>
            次へ進む
          </Button>
        </Link>
      </div>
    </div>
  );
}
