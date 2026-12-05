"use client";

import React from "react";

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
      </div>

      {/* 중심부 창고 시각화 영역 */}
      <div className="flex-1 relative overflow-hidden">
        <WarehouseCanvas />
      </div>

      {/* 하단 우측 주문 입력 영역 */}
      <div className="absolute bottom-4 right-4 z-10">
        <OrderPanel />
      </div>
    </main>
  );
}

/**
 * HeaderStatus: 5단계별 실시간 박스 수 및 누적 출고량을 표시하는 컴포넌트입니다.
 */
function HeaderStatus() {
  return (
    <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-200 flex gap-4 text-sm font-bold">
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">입고</span>
        <span>0</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">보관</span>
        <span>0</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">피킹</span>
        <span>0</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">패킹</span>
        <span>0</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">출고</span>
        <span>0</span>
      </div>
      <div className="w-px h-full bg-slate-200 mx-2" />
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs">누적 출고</span>
        <span className="text-blue-600">0</span>
      </div>
    </div>
  );
}

/**
 * WarehouseCanvas: 창고의 셀과 화물 이동 경로가 시각화되는 메인 캔버스 영역입니다.
 */
function WarehouseCanvas() {
  return (
    <div className="w-full h-full flex items-center justify-center p-10">
      {/* 2x2 격자 형태의 셀 구조 (임시 구현) */}
      <div className="grid grid-cols-2 grid-rows-2 gap-8 w-full max-w-4xl aspect-square">
        {[...Array(4)].map((_, i) => (
          <div 
            key={i} 
            className="bg-white border-4 border-slate-300 rounded-2xl shadow-inner flex items-center justify-center relative overflow-hidden"
          >
            <span className="text-slate-300 font-black text-4xl opacity-20">CELL {i + 1}</span>
            {/* 여기에 BoxStack 및 TemperatureIndicator가 들어갈 예정입니다. */}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * OrderPanel: 품목 및 수량을 선택하여 주문을 넣는 컨트롤 패널입니다.
 */
function OrderPanel() {
  return (
    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-slate-200 w-80">
      <h2 className="text-lg font-bold mb-4 text-slate-800">📦 주문 입력</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">품목 선택</label>
          <select className="w-full p-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="crops">농작물</option>
            <option value="seafood">수산물</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">수량 (1~50박스)</label>
          <input 
            type="number" 
            min="1" 
            max="50" 
            defaultValue="10" 
            className="w-full p-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
          />
        </div>
        <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors shadow-lg active:scale-95">
          주문하기
        </button>
      </div>
    </div>
  );
}
