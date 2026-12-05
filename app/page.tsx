"use client";

import React from "react";
import { WarehouseCanvas } from "@/components/warehouse/WarehouseCanvas";
import { OrderPanel } from "@/components/order/OrderPanel";

/**
 * HeaderStatus: 5단계별 실시간 박스 수 및 누적 출고량을 표시하는 컴포넌트입니다.
 */
function HeaderStatus() {
  return (
    <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-200 flex gap-4 text-sm font-bold">
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">입고</span >
        <span>0</span>
      </div >
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">보관</span >
        <span>0</span>
      </div >
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">피킹</span >
        <span>0</span>
      </div >
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">패킹</span >
        <span>0</span>
      </div >
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">출고</span >
        <span>0</span>
      </div >
      <div className="w-px h-full bg-slate-200 mx-2" />
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">누적 출고</span >
        <span className="text-blue-600">0</span>
      </div >
    </div >
  );
}

/**
 * WarehousePage: WMS 서비스의 메인 페이지 컴포넌트입니다.
 * 전체 화면을 사용하며 상하 스크롤이 없는 구조로 설계되었습니다.
 */
export default function WarehousePage() {
  return (
    <main className="relative w-full h-full bg-slate-100 overflow-hidden flex flex-col">
      {/* 상단 우측 단계 현황판 */}
      <div className="absolute top-4 right-4 z-10">
        <HeaderStatus />
      </div >

      {/* 중심부 창고 시각화 영역 */}
      <div className="flex-1 relative overflow-hidden">
        <WarehouseCanvas />
      </div >

      {/* 하단 우측 주문 입력 영역 */}
      <div className="absolute bottom-4 right-4 z-10">
        <OrderPanel />
      </div >
    </main>
  );
}
