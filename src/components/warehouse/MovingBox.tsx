"use client";

import React from "react";
import { Shipment } from "@/store/useWarehouseStore";

interface MovingBoxProps {
  /** 이동 중인 화물 정보 */
  shipment: Shipment;
}

/**
 * 화면 위를 이동 중인 박스를 나타내는 컴포넌트입니다.
 * GSAP에 의해 position 값이 업데이트되면 해당 좌표로 이동합니다.
 */
export const MovingBox: React.FC<MovingBoxProps> = ({ shipment }) => {
  // 품목에 따른 색상 결정
  const bgColor = shipment.box.category === "crops" ? "bg-green-500" : "bg-blue-500";

  return (
    <div
      className={`absolute w-10 h-8 ${bgColor} rounded shadow-lg border border-white/30 flex items-center justify-center text-[10px] text-white font-bold z-20`}
      style={{
        // 스토어의 position 값을 기반으로 위치 설정
        left: `${shipment.position.x}px`,
        top: `${shipment.position.y}px`,
        transform: "translate(-50%, -50%)", // 중심점 맞춤
      }}
    >
      {shipment.box.category === "crops" ? "🌿" : "🐟"}
    </div>
  );
};
