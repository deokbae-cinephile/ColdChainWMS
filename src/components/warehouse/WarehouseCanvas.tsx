"use client";

import React, { useEffect, useRef } from "react";
import { useWarehouseStore } from "@/store/useWarehouseStore";
import gsap from "gsap";
import { Cell } from "./Cell";
import { MovingBox } from "./MovingBox";

/**
 * WarehouseCanvas: 창고의 셀과 화물 이동 경로가 시각화되는 메인 캔버스 영역입니다.
 */
export const WarehouseCanvas: React.FC = () => {
  const { cells, activeShipments, initWarehouse, addBoxToCell, updateShipmentStage, removeShipment } = useWarehouseStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  useEffect(() => {
    initWarehouse();
  }, [initWarehouse]);

  // 애니메이션 엔진
  useEffect(() => {
    activeShipments.forEach((shipment) => {
      if (shipment.stage === 'incoming') {
        const targetCellElement = cellRefs.current.get(0); // 테스트를 위해 0번 셀 타겟
        
        if (!targetCellElement) return;

        // 실제 DOM 요소의 위치를 가져와서 중심 좌표 계산
        const rect = targetCellElement.getBoundingClientRect();
        const containerRect = containerRef.current?.getBoundingClientRect();

        if (!containerRect) return;

        // 컨테이너 기준 상대 좌표 계산
        const targetX = rect.left - containerRect.left + rect.width / 2;
        const targetY = rect.top - containerRect.top + rect.height / 2;

        const tl = gsap.timeline({
          onComplete: () => {
            addBoxToCell(0, shipment.box);
            updateShipmentStage(shipment.id, 'storage');
            removeShipment(shipment.id);
          }
        });

        tl.to(shipment.position, {
          x: targetX,
          y: targetY,
          duration: 2,
          ease: "power2.inOut",
        });
      }
    });
  }, [activeShipments, addBoxToCell, updateShipmentStage, removeShipment]);

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center p-4 relative">
      {/* 2x2 격자 레이아웃 */}
      <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full max-w-2xl aspect-square relative">
        {cells.map((cell) => (
          <div 
            key={cell.id} 
            ref={(el) => {
              if (el) cellRefs.current.set(cell.id, el);
              else cellRefs.current.delete(cell.id);
            }}
          >
            <Cell cell={cell} />
          </div>
        ))}

        {/* 이동 중인 화물들을 렌더링하는 레이어 */}
        {activeShipments.map((shipment) => (
          <MovingBox key={shipment.id} shipment={shipment} />
        ))}
      </div >
    </div >
  );
};
