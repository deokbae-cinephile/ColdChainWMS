"use client";

import React, { useEffect, useRef } from "react";
import { useWarehouseStore } from "@/store/useWarehouseStore";
import gsap from "gsap";
import { Cell } from "./Cell";
import { MovingBox } from "./MovingBox";
import { getCenterPosition, calculatePath } from "@/utils/geometry";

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
      // 입고(incoming) 단계인 경우에만 애니메이션 실행
      if (shipment.stage === 'incoming') {
        // 목적지 셀 ID 결정 (현재는 0번으로 고정되어 있으나, 향후 shipment.targetCellId 등으로 확장 가능)
        const targetCellId = 0; 
        const targetCellElement = cellRefs.current.get(targetCellId);
        
        if (!targetCellElement || !containerRef.current) return;

        // 1. 목적지 셀의 중심 좌표 계산
        const targetPos = getCenterPosition(targetCellElement, containerRef.current);
        // 시작 위치 (현재 shipment.position)
        const startPos = { x: shipment.position.x, y: shipment.position.y };

        // 2. 경로 생성 (L자형)
        const path = calculatePath(startPos, targetPos);

        // 3. GSAP 타임라인 생성
        const tl = gsap.timeline({
          onComplete: () => {
            // 도착 시 셀에 박스 추가 및 상태 업데이트
            addBoxToCell(targetCellId, shipment.box);
            updateShipmentStage(shipment.id, 'storage');
            removeShipment(shipment.id);
          }
        });

        // 4. 경로를 따라 순차적으로 이동 애니메이션 실행
        path.forEach((point, index) => {
          // 첫 번째 지점(시작점)은 건너뜀 (이미 그 위치에 있음)
          if (index === 0) return;

          tl.to(shipment.position, {
            x: point.x,
            y: point.y,
            duration: index === path.length - 1 ? 1.5 : 1, // 마지막 구간은 조금 더 천천히
            ease: "power2.inOut",
          });
        });
      }
    });
  }, [activeShipments, addBoxToCell, updateShipmentStage, removeShipment]);

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center p-4 relative overflow-hidden">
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