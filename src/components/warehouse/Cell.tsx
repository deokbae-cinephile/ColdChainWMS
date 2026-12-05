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
  // 온도 상태에 따른 배경색 및 아이콘 색상 결정
  const getTemperatureStyle = (status: TemperatureStatus) => {
    switch (status) {
      case "frozen":
        return "bg-blue-100 border-blue-300"; // 냉동: 연한 파란색
      case "chilled":
        return "bg-cyan-50 border-cyan-200"; // 냉장: 연한 하늘색
      case "off":
      default:
        return "bg-gray-100 border-gray-300"; // Off: 회색
    }
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-end w-full h-full aspect-square border-2 rounded-lg transition-colors duration-300 ${getTemperatureStyle(
        cell.temperature
      )}`}
    >
      {/* 셀 ID 표시 (디버깅용) */}
      <span className="absolute top-2 left-2 text-xs font-bold text-gray-400 z-10">
        #{cell.id}
      </span>

      {/* 온도 상태 아이콘 (현재는 텍스트로 대체, 이후 아이콘 적용) */}
      <div className="absolute top-2 right-2 text-xl z-10">
        {cell.temperature === "frozen" && "❄️"}
        {cell.temperature === "chilled" && "🌡️"}
        {cell.temperature === "off" && "🔌"}
      </div>

      {/* 박스 스택 (실제 적재 모습) */}
      <div className="w-full h-full flex items-end justify-center p-2">
        <BoxStack boxes={cell.boxes} />
      </div>

      {/* 적재된 박스 수 표시 (하단) */}
      <div className="absolute bottom-2 text-xs font-medium text-gray-500 z-10 bg-white/50 px-1 rounded">
        {cell.boxes.length} / 10
      </div>
    </div>
  );
};
