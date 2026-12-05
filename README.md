# Cold Chain WMS

입고 → 보관 → 피킹 → 패킹 → 출고의 화물 흐름을 단일 화면에서 실시간으로 시각화하는 콜드 체인 창고 관리 서비스입니다.

## 목차
- [주요 기능](#주요-기능)
- [기술 스택](#기술-스택)
- [프로젝트 구조](#프로젝트-구조)
- [개발 환경 설정](#개발-환경-설정)
- [스크립트 명령어](#스크립트-명령어)
- [관련 문서](#관련-문서)

## 주요 기능
- **실시간 흐름 시뮬레이션**: 화물의 입고부터 출고까지 전 과정을 GSAP 애니메이션으로 시각화
- **콜드 체인 관리**: 냉동, 냉장, Off 상태에 따른 온도 관리 및 시각적 표시
- **창고 적재 시스템**: 2x2 격자 셀 구조 및 FIFO(First-In, First-Out) 기반의 적재/출고 로직
- **주문 및 출고 시스템**: 품목별 주문 입력 및 재고 부족 시 자동 추가 입고 프로세스

## 기술 스택
- **프레임워크:** Next.js 15 (App Router)
- **상태 관리:** Zustand
- **애니메이션:** GSAP
- **스타일:** Tailwind CSS
- **테스트:** Vitest, Playwright

## 프로젝트 구조
```
src/
├─ components/    UI 컴포넌트 (warehouse, ui 등)
├─ store/         Zustand 전역 상태 관리 스토어
├─ hooks/         재사용 가능한 커스텀 훅
├─ utils/         공통 유틸리티 함수
└─ types/         TypeScript 타입 정의

app/            Next.js App Router 페이지 및 레이아웃
public/         정적 리소스 (logo, crops, seafood 등)
docs/           프로젝트 상세 문서 (ROADMAP, DEVELOPMENT, DEPLOYMENT 등)
```

## 개발 환경 설정
```bash
# pnpm이 설치되어 있어야 합니다
# Node.js: 20.x 이상

# 의존성 설치
pnpm install

# 개발 서버 실행
pnpm dev

# 프로젝트 빌드
pnpm build
```

## 스크립트 명령어
| 명령어 | 설명 |
| :--- | :--- |
| `pnpm dev` | 로컬 개발 서버 실행 (`http://localhost:3000`) |
| `pnpm build` | 프로덕션 빌드 생성 |
| `pnpm lint` | ESLint 코드 스타일 검사 |
| `pnpm typecheck` | TypeScript 정적 타입 검사 |
| `pnpm test` | 단위 테스트 실행 |
| `pnpm test:e2e` | E2E 테스트 실행 |

## 관련 문서
- [로드맵 및 WBS (ROADMAP.md)](./docs/ROADMAP.md)
- [개발 가이드 (DEVELOPMENT.md)](./docs/DEVELOPMENT.md)
- [배포 가이드 (DEPLOYMENT.md)](./docs/DEPLOYMENT.md)
- [에이전트 지침서 (AGENTS.md)](./AGENTS.md)
