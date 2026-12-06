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
  const { cells, activeShipments, initWarehouse, addBoxToCell, updateShipmentStage, removeShipment, incrementTotalOutgoing } = useWarehouseStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  useEffect(() => {
    initWarehouse();
  }, [initWarehouse]);

  // 애니메이션 엔진
  useEffect(() => {
    activeShipments.forEach((shipment) => {
      const container = containerRef.current;
      if (!container) return;

      // 1. 입고(incoming) 단계: 화면 밖 -> 셀
      if (shipment.stage === 'incoming') {
        const targetCellId = shipment.targetCellId ?? 0; 
        const targetCellElement = cellRefs.current.get(targetCellId);
        
        if (!targetCellElement) return;

        const targetPos = getCenterPosition(targetCellElement, container);
        const startPos = { x: shipment.position.x, y: shipment.position.y };
        const path = calculatePath(startPos, targetPos);

        const tl = gsap.timeline({
          onComplete: () => {
            addBoxToCell(targetCellId, shipment.box);
            updateShipmentStage(shipment.id, 'storage');
            removeShipment(shipment.id);
          }
        });

        path.forEach((point, index) => {
          if (index === 0) return;
          tl.to(shipment.position, {
            x: point.x,
            y: point.y,
            duration: index === path.length - 1 ? 1.5 : 1,
            ease: "power2.inOut",
          });
        });
      }

      // 2. 출고 시퀀스 (Picking -> Packing -> Outgoing)
      else if (shipment.stage === 'picking' || shipment.stage === 'packing' || shipment.stage === 'outgoing') {
        const packingPoint = { x: container.clientWidth / 2, y: container.clientHeight * 0.8 }; 
        
        if (shipment.stage === 'picking') {
          const currentCellElement = cellRefs.current.get(shipment.targetCellId ?? 0);
          if (!currentCellElement) return;

          const startPos = getCenterPosition(currentCellElement, container);
          const startPosActual = { x: shipment.position.x, y: shipment.position.y };
          const path = calculatePath(startPosActual, packingPoint);

          const tl = gsap.timeline({
            onComplete: () => {
              updateShipmentStage(shipment.id, 'packing');
            }
          });

          path.forEach((point, index) => {
            if (index === 0) return;
            tl.to(shipment.position, {
              x: point.x,
              y: point.y,
              duration: 1,
              ease: "power2.inOut",
            });
          });
        } 
        else if (shipment.stage === 'packing') {
          const tl = gsap.timeline({
            delay: 0.5,
            onComplete: () => {
              updateShipmentStage(shipment.id, 'outgoing');
            }
          });
          tl.to(shipment.position, {
            x: packingPoint.x + (Math.random() * 20 - 10),
            y: packingPoint.y + (Math.random() * 20 - 10),
            duration: 0.5,
            ease: "sine.inOut"
          });
        }
        else if (shipment.stage === 'outgoing') {
          const targetPos = { x: container.clientWidth + 100, y: container.clientHeight + 100 };
          
          const tl = gsap.timeline({
            onComplete: () => {
              // 최종 완료 처리
              incrementTotalOutgoing();
              removeShipment(shipment.id);
            }
          });

          tl.to(shipment.position, {
            x: targetPos.x,
            y: targetPos.y,
            duration: 1.5,
            ease: "power2.in",
          });
        }
      }
    });
  }, [activeShipments, addBoxToCell, updateShipmentStage, removeShipment, incrementTotalOutgoing]);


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
          </div >
        ))}

        {/* 이동 중인 화물들을 렌더링하는 레이어 */}
        {activeShipments.map((shipment) => (
          <MovingBox key={shipment.id} shipment={shipment} />
        ))}
      </div >
    </div >
  );
};