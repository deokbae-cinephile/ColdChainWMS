import React from "react";
import { Cell as CellType, TemperatureStatus } from "@/store/useWarehouseStore";
import { BoxStack } from "./BoxStack";

interface CellProps {
  /** 셀의 데이터 */
  cell: CellType;
}

/**
 * 창고의 개별 셀을 나타내는 컴포넌트입니다.
 * 셀의 온도 상태와 적재된 박스 수를 시각적으로 표시합니다.
 */
export const Cell: React.FC<CellProps> = ({ cell }) => {
  // 온도 상태에 따른 배경색 및 테두리 색상 결정
  const getTemperatureStyle = (status: TemperatureStatus) => {
    switch (status) {
      case "frozen":
        return "bg-blue-50 border-blue-400 shadow-blue-100"; // 냉동: 아주 연한 파란색 배경 + 진한 파란 테두리
      case "chilled":
        return "bg-cyan-50 border-cyan-300 shadow-cyan-100"; // 냉장: 연한 하늘색 배경 + 중간 하늘색 테두리
      case "off":
      default:
        return "bg-gray-100 border-gray-300 shadow-gray-200"; // Off: 회색 배경 + 중간 회색 테두리
    }
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-end w-full h-full aspect-square border-2 rounded-xl transition-all duration-300 shadow-md ${getTemperatureStyle(
        cell.temperature
      )}`}
    >
      {/* 셀 ID 표시 (좌측 상단) */}
      <span className="absolute top-2 left-2 text-[10px] font-bold text-gray-400 z-10">
        #{cell.id}
      </span>

      {/* 온도 상태 아이콘 (우측 상단) */}
      <div className="absolute top-2 right-2 text-xl z-10 drop-shadow-sm">
        {cell.temperature === "frozen" && "❄️"}
        {cell.temperature === "chilled" && "🌡️"}
        {cell.temperature === "off" && "🔌"}
      </div>

      {/* 박스 스택 (중앙 적재 영역) */}
      <div className="w-full h-full flex items-end justify-center p-2">
        <BoxStack boxes={cell.boxes} />
      </div>

      {/* 적재된 박스 수 표시 (하단 중앙) */}
      <div className="absolute bottom-2 text-[10px] font-bold text-gray-500 z-10 bg-white/60 px-1.5 py-0.5 rounded-full backdrop-blur-sm">
        {cell.boxes.length} / 10
      </div>
    </div>
  );
};
