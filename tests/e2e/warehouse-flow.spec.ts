import { test, expect } from '@playwright/test';

test.describe('창고 관리 시스템(WMS) 기본 흐름 테스트', () => {
  test('페이지 로드 시 창고 셀과 테스트 박스가 정상적으로 표시되어야 한다', async ({ page }) => {
    // 1. 페이지 접속
    await page.goto('/');

    // 2. 창고 셀(Cell) 요소들이 존재하는지 확인 (2x2 격자)
    const cells = page.locator('div[class*="grid-cols-2"] >> div[class*="aspect-square"]');
    await expect(cells).toHaveCount(4);

    // 3. 테스트 데이터로 인해 생성된 박스(MovingBox)가 화면에 나타나는지 확인
    // injectTestData에서 생성된 박스는 'absolute' 위치를 가짐
    const movingBox = page.locator('div[class*="absolute"][class*="z-20"]');
    await expect(movingBox).toBeVisible();

    // 4. 박스의 카테고리 아이콘(🐟)이 보이는지 확인
    await expect(movingBox).toContainText('🐟');
  });
});
