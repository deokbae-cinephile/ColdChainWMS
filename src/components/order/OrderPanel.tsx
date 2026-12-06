import React, { useState } from "react";
import { useWarehouseStore, ItemCategory } from "@/store/useWarehouseStore";

/**
 * OrderPanel: 품목 및 수량을 선택하여 주문을 넣는 컨트롤 패널입니다.
 * 사용자의 입력을 받아 스토어의 addShipments 액션을 트리거합니다.
 */
export const OrderPanel: React.FC = () => {
  // 품목 및 수량 상태 관리
  const [category, setCategory] = useState<ItemCategory>("crops");
  const [quantity, setQuantity] = useState<number>(10);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 스토어 액션 가져오기
  const { addShipments } = useWarehouseStore();

  /**
   * 주문하기 버튼 클릭 핸들러
   */
  const handleOrder = async () => {
    if (quantity < 1 || quantity > 50) {
      alert("수량은 1에서 50 사이여야 합니다.");
      return;
    }

    setIsSubmitting(true);

    // 주문 시뮬레이션을 위해 약간의 지연을 줌
    setTimeout(() => {
      const timestamp = Date.now();
      
      // 1. 주문 수량만큼의 박스 데이터를 생성 (incoming 단계)
      const newShipments = Array.from({ length: quantity }, (_, i) => {
        const boxId = `box-${timestamp}-${i}`;
        const shipmentId = `ship-${timestamp}-${i}`;
        const targetCellId = 0;

        return {
          id: shipmentId,
          box: {
            id: boxId,
            category,
            temperature: category === "seafood" ? "frozen" : "chilled",
            createdAt: timestamp,
          },
          stage: 'incoming' as const,
          position: { x: -50, y: 200 },
          targetCellId: targetCellId,
        };
      });

      // 2. (시뮬레이션용) 주문 시점에 셀에서 박스를 미리 빼두는 로직
      // 실제로는 재고가 있는 셀을 찾아야 하지만, 여기서는 0번 셀을 가정함.
      // 실제 구현 시에는 이 작업을 별도의 액션으로 분리하여 호출하는 것이 좋음.
      // 일단 시뮬레이션 흐름을 위해 addShipments 호출 시점에 맞춰 처리.
      // (실제 구현 시에는 주문 완료 시점에 Picking을 위해 박스를 추출해야 함)
      // 현재는 incoming 단계만 구현되어 있으므로, order flow 완성을 위해 다음 단계인 
      // Picking 단계로 진입하는 로직을 추후 구현할 예정.

      addShipments(newShipments);
      setIsSubmitting(false);
    }, 300);
  };

  return (
    <div className="absolute bottom-8 right-8 bg-white/70 backdrop-blur-xl p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white/40 w-80 transition-all hover:shadow-[0_25px_60px_rgba(0,0,0,0.2)]">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-2xl">📦</span>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">주문 입력</h2>
      </div>

      <div className="space-y-5">
        {/* 품목 선택 섹션 */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
            품목 카테로리
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(["crops", "seafood"] as ItemCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  category === cat
                    ? "bg-blue-600 text-white shadow-md shadow-blue-200 scale-[1.02]"
                    : "bg-white/50 text-slate-600 hover:bg-white border border-slate-200"
                }`}
              >
                {cat === "crops" ? "🌾 농작물" : "🐟 수산물"}
              </button>
            ))}
          </div>
        </div>

        {/* 수량 조절 섹션 */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
            주문 수량 ({quantity} 박스)
          </label>
          <input 
            type="range" 
            min="1" 
            max="50" 
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-[10px] font-bold text-slate-400 px-1">
            <span>1</span>
            <span>25</span>
            <span>50</span>
          </div>
        </div>

        {/* 주문 실행 버튼 */}
        <button 
          onClick={handleOrder}
          disabled={isSubmitting}
          className={`w-full py-4 text-white rounded-2xl font-bold text-lg transition-all transform active:scale-95 shadow-lg ${
            isSubmitting 
              ? "bg-slate-400 cursor-not-allowed shadow-none" 
              : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-200"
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

