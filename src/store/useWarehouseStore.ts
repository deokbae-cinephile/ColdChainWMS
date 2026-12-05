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
  // 액션: 박스 출고 (셀에서 제거 - FIFO)
  removeBoxFromCell: (cellId: number) => Box | null;
  // 액션: 화물 이동 상태 업데이트
  updateShipmentPosition: (shipmentId: string, position: { x: number; y: number }) => void;
  updateShipmentStage: (shipmentId: string, stage: Shipment['stage']) => void;
  // 액션: 화물 제거 (출고 완료 후)
  removeShipment: (shipmentId: string) => void;
  // 액션: 누적 출고 수 증가
  incrementTotalOutgoing: () => void;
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
  import { useWarehouseStore } from "@/store/useWarehouseStore";

/**
 * 창고의 초기 상태를 설정하기 위해 테스트용 데이터를 주입합니다.
 */
export const injectTestData = () => {
  const { initWarehouse, addBoxToCell } = useWarehouseStore();
  
  initWarehouse();

  // 테스트용 박스 데이터 생성
  const testBoxes = [
    { id: "test-1", category: "crops" as const, temperature: "chilled" as const, createdAt: Date.now() },
    { id: "test-2", category: "seafood" as const, temperature: "frozen" as const, createdAt: Date.now() + 1 },
    { id: "test-3", category: "crops" as const, temperature: "chilled" as const, createdAt: Date.now() + 2 },
    { id: "test-4", category: "seafood" as const, temperature: "frozen" as const, createdAt: Date.now() + 3 },
  ];

  // 0번 셀에 박스 4개 적재
  testBoxes.forEach((box, index) => {
    // 약간의 지연을 주어 순차적으로 들어오는 느낌을 줌 (실제 시뮬레이션은 아님)
    setTimeout(() => {
      addBoxToCell(0, box);
    }, index * 500);
  });

  // 1번 셀에 박스 2개 적재
  addBoxToCell(1, testBoxes[0]);
  addBoxToCell(1, testBoxes[1]);
};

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
      // 이전 단계 카운트 감소, 새 단계 카운트 증가 로직은 
      // 실제 시뮬레이션 엔진에서 처리하거나 여기서 계산 가능
      return {
        activeShipments: state.activeShipments.map((s) => 
          s.id === shipmentId ? { ...s, stage } : s
        ),
      };
    });
  },

  removeShipment: (shipmentId) => {
    set((state) => ({
      activeShipments: state.activeShipments.filter((s) => s.id !== shipmentId),
    }));
  },

  incrementTotalOutgoing: () => {
    set((state) => ({ totalOutgoing: state.totalOutgoing + 1 }));
  },
}));
