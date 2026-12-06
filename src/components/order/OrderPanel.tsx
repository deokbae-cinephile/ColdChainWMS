import React, { useState } from "react";
import { useWarehouseStore, ItemCategory } from "@/store/useWarehouseStore";

/**
 * OrderPanel: 품목 및 수량을 선택하여 주문을 넣는 컨트롤 패널입니다.
 * 사용자의 입력을 받아 스토어의 processOrder 및 필요 시 replenishStock 액션을 트리거합니다.
 */
export const OrderPanel: React.FC = () => {
  // 품목 및 수량 상태 관리
  const [category, setCategory] = useState<ItemCategory>("crops");
  const [quantity, setQuantity] = useState<number>(10);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 스토어 상태 및 액션 가져오기
  const { cells, processOrder, replenishStock } = useWarehouseStore();

  /**
   * 주문하기 버튼 클릭 핸들러
   */
  const handleOrder = async () => {
    if (quantity < 1 || quantity > 50) {
      alert("수량은 1에서 50 사이여야 합니다.");
      return;
    }

    setIsSubmitting(true);

    const targetCellId = 0; // 현재 시뮬레이션은 0번 셀을 주 타겟으로 함
    const currentStock = cells[targetCellId]?.boxes.length || 0;

    // 1. 재고가 부족한 경우: 재고 보충(Replenishment) 프로세스 우선 실행
    if (currentStock < quantity) {
      // 부족한 수량을 10박스 단위로 올림하여 계산
      const needed = Math.ceil((quantity - currentStock) / 10) * 10;
      
      // 재고 보충 애니메이션 시작
      replenishStock(category, needed);

      // 입고 애니메이션이 진행될 시간을 확보한 후 주문 처리 (약 2.5초 후)
      // 실제 운영 환경에서는 입고 완료 이벤트를 구독해야 하지만,
      // 시뮬레이션 특성상 지연 시간을 두어 시각적 흐름을 구현합니다.
      setTimeout(() => {
        processOrder({
          targetCellId,
          quantity,
          category,
        });
        setIsSubmitting(false);
      }, 2500);
    } else {
      // 2. 재고가 충분한 경우: 즉시 주문 처리
      setTimeout(() => {
        processOrder({
          targetCellId,
          quantity,
          category,
        });
        setIsSubmitting(false);
      }, 300);
    }
  };

  return (
    <div className="absolute bottom-8 right-8 bg-white/60 backdrop-blur-2xl p-6 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/50 w-80 transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.15)]">
      <div className="flex items-center gap-3 mb-7">
        <div className="p-2 bg-indigo-100 rounded-xl">
          <span className="text-xl">📦</span>
        </div>
        <h2 className="text-xl font-black text-slate-800 tracking-tight">주문 입력</h2>
      </div>

      <div className="space-y-6">
        {/* 품목 선택 섹션 */}
        <div className="space-y-3">
          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-[0.1em] ml-1">
            품목 카테고리
          </label>
          <div className="grid grid-cols-2 gap-3">
            {(["crops", "seafood"] as ItemCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`py-3 rounded-2xl text-sm font-bold transition-all duration-300 ${
                  category === cat
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-[1.02]"
                    : "bg-white/50 text-slate-600 hover:bg-white border border-slate-200/50"
                }`}
              >
                {cat === "crops" ? "🌾 농작물" : "🐟 수산물"}
              </button>
            ))}
          </div>
        </div>

        {/* 수량 조절 섹션 */}
        <div className="space-y-3">
          <div className="flex justify-between items-end ml-1">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-[0.1em]">
              주문 수량
            </label>
            <span className="text-sm font-black text-indigo-600">{quantity} <span className="text-xs font-medium text-slate-400">박스</span></span>
          </div>
          <div className="relative pt-2">
            <input 
              type="range" 
              min="1" 
              max="50" 
              step="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-2 px-0.5">
              <span>1</span>
              <span>25</span>
              <span>50</span>
            </div>
          </div>
        </div>

        {/* 주문 실행 버튼 */}
        <button 
          onClick={handleOrder}
          disabled={isSubmitting}
          className={`w-full py-4 text-white rounded-2xl font-black text-lg transition-all duration-300 transform active:scale-[0.97] shadow-xl ${
            isSubmitting 
              ? "bg-slate-300 cursor-not-allowed shadow-none" 
              : "bg-slate-800 hover:bg-slate-700 shadow-slate-200"
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              처리 중...
            </span>
          ) : "주문하기"}
        </button>
      </div>
    </div>
  );
};
