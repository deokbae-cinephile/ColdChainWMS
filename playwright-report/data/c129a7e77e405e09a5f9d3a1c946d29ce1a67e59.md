# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: warehouse-flow.spec.ts >> 창고 관리 시스템(WMS) 기본 흐름 테스트 >> 페이지 로드 시 창고 셀과 테스트 박스가 정상적으로 표시되어야 한다
- Location: tests/e2e/warehouse-flow.spec.ts:4:3

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('창고 관리 시스템(WMS) 기본 흐름 테스트', () => {
  4  |   test('페이지 로드 시 창고 셀과 테스트 박스가 정상적으로 표시되어야 한다', async ({ page }) => {
  5  |     // 1. 페이지 접속
> 6  |     await page.goto('/');
     |                ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  7  | 
  8  |     // 2. 창고 셀(Cell) 요소들이 존재하는지 확인 (2x2 격자)
  9  |     const cells = page.locator('div[class*="grid-cols-2"] >> div[class*="aspect-square"]');
  10 |     await expect(cells).toHaveCount(4);
  11 | 
  12 |     // 3. 테스트 데이터로 인해 생성된 박스(MovingBox)가 화면에 나타나는지 확인
  13 |     // injectTestData에서 생성된 박스는 'absolute' 위치를 가짐
  14 |     const movingBox = page.locator('div[class*="absolute"][class*="z-20"]');
  15 |     await expect(movingBox).toBeVisible();
  16 | 
  17 |     // 4. 박스의 카테고리 아이콘(🐟)이 보이는지 확인
  18 |     await expect(movingBox).toContainText('🐟');
  19 |   });
  20 | });
  21 | 
```