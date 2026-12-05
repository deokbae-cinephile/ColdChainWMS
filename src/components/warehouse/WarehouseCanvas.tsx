"use client";

import React, { useEffect } from "react";
import { useWarehouseStore } from "@/store/useWarehouseStore";
import { Cell } from "./Cell";

/**
 * 창고의 전체적인 격자 레이아웃을 담당하는 컴포넌트입니다.
 * 2x2 격자 구조를 구현하며, 스토어의 셀 상태를 구독합니다.
 */
export const WarehouseCanvas: React.FC = () => {
  // 스토어에서 셀 상태와 초기화 액션을 가져옵니다.
  const { cells, initWarehouse } = useWarehouseStore();

  // 컴포넌트 마운트 시 창고를 초기화합니다.
  useEffect(() => {
    initWarehouse();
  }, [initWarehouse]);

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      {/* 2x2 격자 레이아웃 구현 */}
      <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full max-w-2xl aspect-square">
        {cells.map((cell) => (
          <Cell key={cell.id} cell={cell} />
        ))}
      </div>
    </div>
  );
};
