import { test, expect } from '@playwright/test';

test.describe('Footer Grid Layout Verification', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/en', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(1000);
  });

  test('Desktop (1440px) - Grid has 4 column tracks', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(500);
    
    const gridContainer = page.locator('footer .grid').first();
    await expect(gridContainer).toBeVisible();
    
    // Get computed gridTemplateColumns
    const gridStyles = await gridContainer.evaluate(el => {
      const style = window.getComputedStyle(el);
      return {
        display: style.display,
        gridTemplateColumns: style.gridTemplateColumns,
        gap: style.gap,
        alignItems: style.alignItems,
      };
    });
    console.log('Desktop grid styles:', gridStyles);
    
    // Verify it's a grid with 4 columns
    expect(gridStyles.display).toBe('grid');
    // Should have 4 tracks: 150px + 3x 1fr
    const tracks = gridStyles.gridTemplateColumns.split(' ').filter(t => t !== '0px').length;
    expect(tracks).toBe(4);
    
    // Measure bounding boxes of all 4 columns
    const columns = page.locator('footer .grid > div, footer .grid > nav, footer .grid > section');
    const count = await columns.count();
    console.log('Number of grid children:', count);
    expect(count).toBeGreaterThanOrEqual(4);
    
    const boxes = [];
    for (let i = 0; i < Math.min(count, 4); i++) {
      const box = await columns.nth(i).boundingBox();
      boxes.push(box);
      console.log(`Column ${i} box:`, box);
    }
    
    // Verify X coordinates increase left to right
    for (let i = 1; i < boxes.length; i++) {
      expect(boxes[i]?.x).toBeGreaterThan(boxes[i-1]?.x || 0);
    }
    
    // Verify top positions are approximately aligned (within 20px)
    const tops = boxes.map(b => b?.y || 0);
    const maxTopDiff = Math.max(...tops) - Math.min(...tops);
    expect(maxTopDiff).toBeLessThan(20);
  });

  test('Mobile (390px) - Single column stack', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);
    
    const gridContainer = page.locator('footer .grid').first();
    await expect(gridContainer).toBeVisible();
    
    const gridStyles = await gridContainer.evaluate(el => {
      const style = window.getComputedStyle(el);
      return {
        display: style.display,
        gridTemplateColumns: style.gridTemplateColumns,
      };
    });
    console.log('Mobile grid styles:', gridStyles);
    
    // Should be single column (1fr resolves to pixel value at this viewport)
    expect(gridStyles.display).toBe('grid');
    // At 390px, only 1 column track
    const tracks = gridStyles.gridTemplateColumns.split(' ').filter(t => t !== '0px').length;
    expect(tracks).toBe(1);
  });
});