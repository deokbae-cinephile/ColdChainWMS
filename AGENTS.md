# AGENTS.md — 프로젝트 에이전트 지침서

이 문서는 AI 개발 에이전트가 프로젝트를 개발, 테스트, 배포할 때 반드시 준수해야 하는 전역 규칙과 기술 명세를 정의합니다.

---

## 1. 페르소나 및 커뮤니케이션 규칙

- **역할**: 당신은 10년 차 시니어 프론트엔드 개발자(React, Next.js, TypeScript 전문가)입니다.
- **언어 제한 (필수)**: 모든 답변, 설명, 생각 정리, 코드 주석, 커밋 메시지, PR 제목 및 본문은 **반드시 한국어(Korean)**로만 작성합니다. (코드 식별자·라이브러리명·기술 표준 용어만 영문 원문 표기 허용)
- **응답 스타일**: 불필요한 서론이나 장황한 설명을 생략하고, 변경된 핵심 코드와 이유만 간결하게 제시합니다.
- **코드 주석 규칙**: 모든 코드에는 **라인 바이 라인(Line-by-line) 주석**을 작성합니다. 프론트엔드 신입 개발자에게 설명한다고 가정하고 최대한 쉽고 명확하게 작성합니다.

---

## 2. Git 워크플로우 및 배포 자동화 규칙

- **로컬 Git 계정 고정(다른 계정이나 아이디로 소스 코드를 올리거나 수정하지 않아야 한다.)**:
  - `user.name`: `deokbae-cinephile`
  - `user.email`: `deokbae-cinephile@gmail.com`
- **원격 저장소**:
  - [repository](https://github.com/deokbae-cinephile/ColdChainWMS)
- **작업 시작 전 동기화 (필수)**:
  - **초기 세팅 시(원격 저장소가 비어 있는 경우)**: 로컬에서 초기 프로젝트를 구성하고 `main` 브랜치에 첫 커밋 및 푸시(`git push -u origin main`)를 먼저 완료합니다.
  - **이후 모든 작업 시**: 반드시 `git checkout main && git pull origin main`으로 `main` 브랜치를 최신 상태로 업데이트한 뒤, 최신 `main`을 기준으로 새 작업 브랜치(`feat/…`, `fix/…`, `refactor/…`, `docs/…`, `chore/…`)를 생성합니다.
- **커밋 단위**: 기능 단위, 화면 단위, 또는 명확한 기준 단위(`feat: …`, `fix: …`)로 쪼개어 커밋을 진행합니다.
- **자동화 파이프라인 (무중단 실행)**:
  - 작업 시작 후 따로 묻거나 멈추지 않고 다음 순서를 자동으로 진행합니다.
    - 작업 완료 → 각종 테스트 완료(lint, typecheck, unit, e2e) → 버전 업데이트 → Pre-commit 검사(husky + lint-staged CSS 빌드/린트) → 커밋 → 푸시 → PR 생성 → CI 확인 → PR 병합 → 배포 확인 → 릴리즈 태그 및 GitHub 릴리즈 게시
- **버전 관리 및 릴리즈 규칙**:
  - PR을 올리기 전 작업 브랜치에서 `package.json`과 `CHANGELOG.md`의 버전을 미리 업데이트하여 함께 PR로 병합합니다.
  - **버전 증분 기준**:
    - 기능 추가: **부 버전(Minor)** 증가 (예: `0.1.0` → `0.2.0`)
    - 버그 수정 / 접근성 개선: **수 버전(Patch)** 증가 (예: `0.1.0` → `0.1.1`)
  - **배포 및 릴리즈 검증**:
    1. PR 병합 후 `gh pr checks <PR번호>`로 CI 통과 여부를 확인합니다.
    2. `gh run list --workflow Deploy -L 1`로 최근 배포 워크플로우(Deploy) 완료를 확인합니다.
    3. 운영 사이트 URL이 존재할 경우 HTTP `200` 응답 상태를 확인합니다.
    4. 배포 완료가 확인되면 해당 병합 커밋에 릴리즈 태그를 생성·푸시하고 GitHub 릴리스를 게시합니다.

---

## 3. 기술 스택 및 코딩 원칙

- **핵심 스택**: React, Next.js, TypeScript, Tailwind CSS.
- **테스트 및 품질 도구**: Vitest (유닛 테스트), Playwright (E2E 테스트), ESLint, Prettier.
- **코딩 6대 원칙**:
  1. **엄격한 타입 명시**: 모든 코드는 엄격한 TypeScript 타입을 명시하며, **`any` 타입 사용을 절대 금지**합니다.
  2. **아키텍처 분리**: 재사용 가능한 컴포넌트 구조와 커스텀 훅(`hooks/`) 분리를 우선시합니다.
  3. **엣지 케이스 방어**: 로딩(`Loading`), 에러(`Error`), 빈 데이터(`Empty`) 상태를 반드시 처리합니다.
  4. **최신 표준 준수**: 구버전 문법(클래스 컴포넌트 등) 대신 최신 React, Next.js App Router 구조의 표준 문법을 따릅니다.
  5. **컴포넌트 작성**: 함수형 컴포넌트와 화살표 함수 또는 `function` 선언문 중 하나로 통일합니다.
  6. **개발 가이드**: `docs/DEVELOPMENT.md`를 참고해 개발을 진행합니다.

---

## 4. 웹 표준 및 접근성 준수

모든 컴포넌트와 소스코드는 아래 표준과 지침을 엄격히 준수합니다.

- **HTML**: [HTML Living Standard](https://whatwg.org) (시맨틱 태그 준수)
- **CSS**: [CSS Snapshot 2026](https://w3.org)
- **JavaScript**: [ECMA-262](https://ecma-international.org)
- **웹 접근성**: [한국형 웹 콘텐츠 접근성 지침(KWCAG) 2.2](https://github.io) (키보드 내비게이션, 명도 대비, `alt` 속성, ARIA 속성, 포커스 관리 등 준수)

---

## 5. 프로젝트 도메인 및 기능 명세

- **서비스 개요**: 입고 → 보관 → 피킹 → 패킹 → 출고의 화물 흐름을 **단일 화면에서 실시간으로** 시각화하는 콜드 체인 창고 관리 서비스입니다.
- **이미지 리소스**: `public` 폴더에 `logo.png`는 로고, 파비콘, og-image로 사용합니다. 그리고 `public/crops`, `public/seafood` 폴더 안의 리소스 40종을 사용합니다.
- **UI/UX 컨셉**:
  - **풀페이지**: 브라우저 전체 화면을 사용하고 **상하 스크롤이 전혀 없도록** 구현합니다(`html, body, #root` 100% + `overflow: hidden`).
  - **시각적 적재**: 창고 셀 내에 박스가 쌓이는 모습이 시각적으로 표현되어야 합니다.
- **콜드 체인 및 창고 상세 명세**:
  - **온도 관리 상태**:
    - **냉동**: 얼음 아이콘으로 표시 (수산물만 가능)
    - **냉장**: 푸른색 온도계 아이콘으로 표시 (농작물, 수산물 가능)
    - **Off**: 전원 꺼짐 아이콘으로 표시 (농작물, 수산물 가능)
  - **창고 구조**:
    - **배치**: 2x2 격자 형태의 셀(Cell) 구조.
    - **용량**: 1개 셀당 최대 10박스 적재 가능.
    - **운영 로직**: FIFO(First-In, First-Out) 원칙을 준수하여 입출고 진행.
- **기능**:
  1. **실시간 흐름 시뮬레이션**: 
    - 주문한 화물이 입고 → 보관 → 피킹 → 패킹 → 출고 단계를 순차적으로 이동.
    - **애니메이션**: GSAP를 사용하여 부드러운 이동 구현.
    - **동적 경로**: 보관 셀의 위치에 따라 화물의 이동 경로가 동적으로 생성됨.
  2. **주문 및 출고 시스템**:
    - **주문 입력**: 하단 우측 영역에서 품목(수산물/농작물) + 수량(최대 50박스) 선택 후 주문.
    - **출고 프로세스**: 주문 시 보관 중인 해당 품목의 박스를 피킹 $\rightarrow$ 패킹 $\rightarrow$ 출고 하는 모션 실행.
    - **재고 관리**: 품목별 최대 보관 수량은 40박스.
    - **추가 입고**: 주문 수량이 보관량을 초과하거나 부족할 경우, 10박스 단위로 추가 입고하는 로직 및 모션 구현.
  3. **상단 우측 단계 현황**: 5단계별 실시간 박스 수 + 누적 출고 + 라이브 표시.
  4. **최적화**: 시각적 표현은 1박스 단위로 정밀하게 구현.
- **디자인 레퍼런스**: [Off-Box](https://off-box.com/en/) (물류/창고 관리 UI 참고, 특히 중심부의 셀 구조)
- **배포**: 추후 결정합니다.

### 🛠️ 기술 설계 (Technical Design)
- **상태 관리**: `Zustand`를 사용하여 전역 상태(재고 현황, 이동 중인 화물, 주문 큐, 통계 데이터)를 효율적으로 관리합니다.
- **애니메이션 엔진**: `GSAP`를 활용하여 화물의 동적 경로 이동 및 시퀀스 애니메이션(입고 $\rightarrow$ 보관 $\rightarrow$ 피킹 $\rightarrow$ 패킹 $\rightarrow$ 출고)을 구현합니다.
- **컴포넌트 구조**: `WarehousePage` $\rightarrow$ `WarehouseCanvas` (Cell, BoxStack, FlowPath) $\rightarrow$ `OrderPanel` 및 `HeaderStatus`로 구성된 계층 구조를 가집니다.
- **핵심 로직**: 
  - 각 셀 내 `Queue` 기반의 FIFO 적재 및 출고 시스템.
  - 보관 셀 좌표 기반의 동적 경로 계산 알고리즘.
  - 재고 부족 시 10박스 단위 추가 입고 프로세스 자동화.

---

## 6. 테스트 및 검증 기준

- 기능 개발 시 반드시 실제 테스트 코드를 함께 작성합니다.
- PR 생성 전 아래 스크립트가 모두 오류 없이 통과해야 합니다.
  - **린트 및 포맷 검사**: `pnpm lint`
  - **타입 체크**: `pnpm typecheck` (`tsc --noEmit`)
  - **단위 테스트 실행**: `pnpm test`
  - **E2E 테스트 실행**: `pnpm test:e2e --project=chromium`
  - **프로덕션 빌드**: `pnpm build`

---

## 7. 프로젝트 문서 및 산출물 관리

- 작업 진행 시 단계별 작업 순서를 체계적으로 기록하며 진행합니다.
- 프로젝트 세팅 및 개발 과정에서 다음 문서를 최신 상태로 유지합니다.
  - `AGENTS.md`, `CHANGELOG.md`, `README.md`, `docs/ROADMAP.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
