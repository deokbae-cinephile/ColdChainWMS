import { create } from 'zustand';

/**
 * 화물의 온도 상태 정의
 */
export type TemperatureStatus = 'frozen' | 'chilled' | 'off';

/**
 * 화물 품목 정의
 */
export type ItemCategory = 'crops' | 'seafood';

/**
 * 개별 박스 정보
 */
export interface Box {
  id: string;
  category: ItemCategory;
  temperature: TemperatureStatus;
  createdAt: number; // FIFO 관리를 위한 생성 시간
}

/**
 * 창고 셀 정보
 */
export interface Cell {
  id: number;
  boxes: Box[]; // 셀 내 적재된 박스 리스트 (FIFO)
  temperature: TemperatureStatus;
}

/**
 * 이동 중인 화물 정보
 */
export interface Shipment {
  id: string;
  box: Box;
  stage: 'incoming' | 'storage' | 'picking' | 'packing' | 'outgoing';
  position: { x: number; y: number };
  targetCellId?: number; // 피킹할 셀 또는 입고될 셀의 ID
}

/**
 * WMS 전역 상태 인터페이스
 */
interface WarehouseState {
  // 창고 셀 상태 (2x2 격자)
  cells: Cell[];
  // 현재 이동 중인 화물들
  activeShipments: Shipment[];
  // 누적 출고 수량
  totalOutgoing: number;
  // 단계별 실시간 박스 수
  stageCounts: {
    incoming: number;
    storage: number;
    picking: number;
    packing: number;
    outgoing: number;
  };

  // 액션: 초기화
  initWarehouse: () => void;
  // 액션: 박스 입고 (셀에 추가)
  addBoxToCell: (cellId: number, box: Box) => void;
  // 액션: 새로운 화물 이동 시작 (입고 단계)
  addShipment: (shipment: Shipment) => void;
  // 액션: 여러 화물을 한 번에 추가 (배치 처리용)
  addShipments: (shipments: Shipment[]) => void;
  // 액션: 박스 출고 (셀에서 제거 - FIFO)
  removeBoxFromCell: (cellId: number) => Box | null;
  // 액션: 화물 이동 상태 업데이트
  updateShipmentPosition: (shipmentId: string, position: { x: number; y: number }) => void;
  // 액션: 화물 이동 상태 업데이트
  updateShipmentStage: (shipmentId: string, stage: Shipment['stage']) => void;
  // 액션: 화물 제거 (출고 완료 후)
  removeShipment: (shipmentId: string) => void;
  // 액션: 누적 출고 수 증가
  incrementTotalOutgoing: () => void;
  // 액션: 주문 처리 (Picking 시작)
  processOrder: (order: { targetCellId: number; quantity: number; category: ItemCategory }) => void;
  // 액션: 재고 부족 시 추가 입고 (Replenishment)
  replenishStock: (category: ItemCategory, amount: number) => void;
}

/**
 * WMS 전역 상태 스토어
 */
export const useWarehouseStore = create<WarehouseState>((set) => ({
  cells: [],
  activeShipments: [],
  totalOutgoing: 0,
  stageCounts: {
    incoming: 0,
    storage: 0,
    picking: 0,
    packing: 0,
    outgoing: 0,
  },

  initWarehouse: () => {
    // 2x2 격자 셀 초기화 (총 4개)
    set({
      cells: Array.from({ length: 4 }, (_, i) => ({
        id: i,
        boxes: [],
        temperature: 'off',
      })),
    });
  },

  addBoxToCell: (cellId, box) => {
    set((state) => {
      const newCells = [...state.cells];
      const cell = newCells[cellId];
      if (cell && cell.boxes.length < 10) {
        cell.boxes.push(box);
      }
      return { cells: newCells };
    });
  },

  addShipment: (shipment) => {
    set((state) => ({
      activeShipments: [...state.activeShipments, shipment],
      stageCounts: {
        ...state.stageCounts,
        [shipment.stage]: state.stageCounts[shipment.stage] + 1,
      },
    }));
  },

  addShipments: (shipments) => {
    set((state) => {
      const newShipments = [...state.activeShipments, ...shipments];
      const newStageCounts = { ...state.stageCounts };
      
      shipments.forEach(s => {
        newStageCounts[s.stage] = (newStageCounts[s.stage] || 0) + 1;
      });

      return {
        activeShipments: newShipments,
        stageCounts: newStageCounts,
      };
    });
  },

  removeBoxFromCell: (cellId) => {
    let removedBox: Box | null = null;
    set((state) => {
      const newCells = [...state.cells];
      const cell = newCells[cellId];
      if (cell && cell.boxes.length > 0) {
        removedBox = cell.boxes.shift()!; // FIFO: 가장 먼저 들어온 박스 제거
      }
      return { cells: newCells };
    });
    return removedBox;
  },

  updateShipmentPosition: (shipmentId, position) => {
    set((state) => ({
      activeShipments: state.activeShipments.map((s) => 
        s.id === shipmentId ? { ...s, position } : s
      ),
    }));
  },

  updateShipmentStage: (shipmentId, stage) => {
    set((state) => {
      const shipment = state.activeShipments.find((s) => s.id === shipmentId);
      if (!shipment || shipment.stage === stage) return state;

      const prevStage = shipment.stage;
      return {
        activeShipments: state.activeShipments.map((s) =>
          s.id === shipmentId ? { ...s, stage } : s
        ),
        stageCounts: {
          ...state.stageCounts,
          [prevStage]: Math.max(0, state.stageCounts[prevStage] - 1),
          [stage]: state.stageCounts[stage] + 1,
        },
      };
    });
  },

  removeShipment: (shipmentId) => {
    set((state) => {
      const shipment = state.activeShipments.find((s) => s.id === shipmentId);
      if (!shipment) return state;

      return {
        activeShipments: state.activeShipments.filter((s) => s.id !== shipmentId),
        stageCounts: {
          ...state.stageCounts,
          [shipment.stage]: Math.max(0, state.stageCounts[shipment.stage] - 1),
        },
      };
    });
  },

  incrementTotalOutgoing: () => {
    set((state) => ({ totalOutgoing: state.totalOutgoing + 1 }));
  },
  // 액션: 주문 처리 (Picking 시작)
  processOrder: (order: { targetCellId: number; quantity: number; category: ItemCategory }) => {
    const { removeBoxFromCell, addShipment } = useWarehouseStore.getState();
    const timestamp = Date.now();

    for (let i = 0; i < order.quantity; i++) {
      const removedBox = removeBoxFromCell(order.targetCellId);
      
      if (removedBox) {
        const shipment: Shipment = {
          id: `ship-out-${timestamp}-${i}`,
          box: removedBox,
          stage: 'picking',
          position: { x: 0, y: 0 }, // 셀의 위치에서 시작해야 함 (실제 좌표 계산 필요)
          targetCellId: order.targetCellId,
        };
        addShipment(shipment);
      }
    }
  },
  // 액션: 재고 부족 시 추가 입고 (Replenishment)
  replenishStock: (category: ItemCategory, amount: number) => {
    const { addShipment } = useWarehouseStore.getState();
    const timestamp = Date.now();

    for (let i = 0; i < amount; i++) {
      const newBox: Box = {
        id: `replenish-${timestamp}-${i}`,
        category: category,
        temperature: category === 'seafood' ? 'frozen' : 'chilled',
        createdAt: timestamp,
      };

      const shipment: Shipment = {
        id: `ship-in-${timestamp}-${i}`,
        box: newBox,
        stage: 'incoming',
        position: { x: -50, y: 200 }, // 화면 왼쪽 밖에서 시작
      };
      addShipment(shipment);
    }
  },
}));

/**
 * 테스트용 데이터 주입 함수
 */
export const injectTestData = () => {
  const { initWarehouse, addBoxToCell, addShipment } = useWarehouseStore.getState();
  
  initWarehouse();

  // 1. 먼저 셀에 박스 몇 개를 미리 채워둡니다 (보관 상태 시뮬레이션)
  const existingBoxes: Box[] = [
    { id: "e1", category: "crops", temperature: "chilled", createdAt: Date.now() },
    { id: "e2", category: "seafood", temperature: "frozen", createdAt: Date.now() + 1 },
  ];
  
  existingBoxes.forEach((box) => addBoxToCell(0, box));

  // 2. 새로운 화물이 입고되는 애니메이션 트리거 (시각적 확인을 위해 1초 뒤 실행)
  setTimeout(() => {
    const newBox: Box = {
      id: `new-box-${Date.now()}`,
      category: "seafood",
      temperature: "frozen",
      createdAt: Date.now(),
    };

    const shipment: Shipment = {
      id: `ship-${Date.now()}`,
      box: newBox,
      stage: 'incoming',
      position: { x: -50, y: 200 }, // 화면 왼쪽 밖
    };

    addShipment(shipment);
  }, 1000);
};