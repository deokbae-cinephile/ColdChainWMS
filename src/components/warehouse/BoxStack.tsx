"use client";

import React from "react";
import { Box } from "@/store/useWarehouseStore";

interface BoxStackProps {
  /** 셀에 적재된 박스 리스트 */
  boxes: Box[];
}

/**
 * 개별 박스의 시각적 요소를 정의하는 컴포넌트입니다.
 */
const BoxItem: React.FC<{ box: Box }> = ({ box }) => {
  // 품목에 따른 색상 결정 (농작물: 초록, 수산물: 파랑)
  const bgColor = box.category === "crops" ? "bg-green-500" : "bg-blue-500";

  return (
    <div
      className={`w-12 h-8 ${bgColor} rounded shadow-sm border border-white/20 flex items-center justify-center text-[10px] text-white font-bold`}
    >
      {/* 박스 내부의 작은 아이콘이나 텍스트 (추후 확장) */}
      {box.category === "crops" ? "🌿" : "🐟"}
    </div>
  );
};

/**
 * 셀 내부에 박스들을 쌓아 올리는 컴포넌트입니다.
 * FIFO 순서에 따라 아래에서부터 위로 쌓이는 시각적 효과를 줍니다.
 */
export const BoxStack: React.FC<BoxStackProps> = ({ boxes }) => {
  return (
    <div className="flex flex-col-reverse items-center gap-1 w-full h-full justify-start pb-2">
      {/* 
        flex-col-reverse를 사용하여 
        배열의 앞쪽(가장 먼저 들어온 박스)이 아래에 위치하도록 합니다. 
      */}
      {boxes.map((box) => (
        <BoxItem key={box.id} box={box} />
      ))}
    </div>
  );
};
