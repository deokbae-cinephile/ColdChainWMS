/**
 * 창고 내 요소들의 위치 및 경로 계산을 위한 유틸리티 함수입니다.
 */

export interface Point {
  x: number;
  y: number;
}

/**
 * 특정 DOM 요소의 중심 좌표를 컨테이너 기준 상대 좌표로 반환합니다.
 */
export const getCenterPosition = (
  element: HTMLElement,
  container: HTMLElement
): Point => {
  const rect = element.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();

  return {
    x: rect.left - containerRect.left + rect.width / 2,
    y: rect.top - containerRect.top + rect.height / 2,
  };
};

/**
 * 두 지점 사이의 경로를 생성합니다. 
 * 격자 구조를 고려하여 L자형(Manhattan) 경로를 생성합니다.
 */
export const calculatePath = (start: Point, end: Point): Point[] => {
  // 1. 시작점과 끝점 사이의 중간 지점(꺾이는 지점) 계산
  // x축을 먼저 이동한 후 y축으로 이동하는 L자형 경로
  const midPoint: Point = {
    x: end.x,
    y: start.y,
  };

  // 2. 경로 배열 반환 (시작점 -> 중간 지점 -> 끝점)
  // 만약 시작점과 중간점이 같다면(이미 x가 같음) 중간점을 제외하고 반환
  if (Math.abs(start.x - midPoint.x) < 1 && Math.abs(start.y - midPoint.y) < 1) {
    return [start, end];
  }

  return [start, midPoint, end];
};
