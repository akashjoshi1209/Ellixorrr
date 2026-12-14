import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('Footer Layout Verification', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/en`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(1000);
  });

  test('Debug - check className on emblem', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(500);
    
    const emblem = page.locator('footer img').first();
    await expect(emblem).toBeVisible();
    
    // Check className
    const className = await emblem.getAttribute('class');
    console.log('Emblem className:', className);
    
    // Check computed styles
    const computedStyles = await emblem.evaluate(el => {
      const style = window.getComputedStyle(el);
      return {
        width: style.width,
        height: style.height,
        maxWidth: style.maxWidth,
        objectFit: style.objectFit,
        flexShrink: style.flexShrink,
      };
    });
    console.log('Emblem computed styles:', computedStyles);
    
    // Check parent styles
    const parentStyles = await emblem.evaluate(el => {
      const parent = el.parentElement;
      if (!parent) return null;
      const style = window.getComputedStyle(parent);
      return {
        display: style.display,
        width: style.width,
      };
    });
    console.log('Parent styles:', parentStyles);
  });

  test('Desktop (1440px) - footer layout and dimensions', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(500);
    
    const footer = page.locator('footer').first();
    await expect(footer).toBeVisible();
    
    // Check emblem dimensions
    const emblem = page.locator('footer img').first();
    await expect(emblem).toBeVisible();
    const emblemBox = await emblem.boundingBox();
    console.log('Desktop emblem box:', emblemBox);
    expect(emblemBox?.width).toBeCloseTo(150, 0);
    
    // Check column content - Resources, Company, Connect
    const columns = page.locator('footer h3');
    await expect(columns).toHaveCount(3);
    const columnTitles = await columns.allTextContents();
    console.log('Desktop column titles:', columnTitles);
    expect(columnTitles).toContain('Resources');
    expect(columnTitles).toContain('Company');
    expect(columnTitles).toContain('Connect');
    
    // Check Resources links
    const resourcesColumn = page.locator('footer h3:has-text("Resources")').locator('..');
    const resourcesLinks = resourcesColumn.locator('li a');
    await expect(resourcesLinks).toHaveCount(4);
    const resourcesTexts = await resourcesLinks.allTextContents();
    console.log('Desktop Resources links:', resourcesTexts);
    expect(resourcesTexts).toEqual(['Services', 'About', 'Work', 'Contact']);
    
    // Check Company links
    const companyColumn = page.locator('footer h3:has-text("Company")').locator('..');
    const companyLinks = companyColumn.locator('li a');
    await expect(companyLinks).toHaveCount(2);
    const companyTexts = await companyLinks.allTextContents();
    console.log('Desktop Company links:', companyTexts);
    expect(companyTexts).toEqual(['Privacy Policy', 'Terms of Service']);
    
    // Check Connect links
    const connectColumn = page.locator('footer h3:has-text("Connect")').locator('..');
    const connectLinks = connectColumn.locator('li a');
    await expect(connectLinks).toHaveCount(3);
    const connectTexts = await connectLinks.allTextContents();
    console.log('Desktop Connect links:', connectTexts);
    expect(connectTexts).toEqual(['GitHub', 'X / Twitter', 'LinkedIn']);
    
    // Check wordmark font size
    const wordmark = page.locator('footer span:has-text("ELLIXORRR")');
    await expect(wordmark).toBeVisible();
    const wordmarkStyle = await wordmark.evaluate(el => {
      const style = window.getComputedStyle(el);
      return {
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        letterSpacing: style.letterSpacing,
        textAlign: style.textAlign,
      };
    });
    console.log('Desktop wordmark style:', wordmarkStyle);
    // 108px = 6.75rem at 16px base
    const fontSizePx = parseFloat(wordmarkStyle.fontSize);
    expect(fontSizePx).toBeCloseTo(108, 0);
    expect(wordmarkStyle.fontWeight).toBe('700');
    expect(wordmarkStyle.textAlign).toBe('center');
    
    // Check no horizontal overflow
    const bodyScrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = 1440;
    expect(bodyScrollWidth).toBeLessThanOrEqual(viewportWidth);
  });

  test('Tablet (768px) - footer responsive layout', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(500);
    
    const emblem = page.locator('footer img').first();
    await expect(emblem).toBeVisible();
    const emblemBox = await emblem.boundingBox();
    console.log('Tablet emblem box:', emblemBox);
    expect(emblemBox?.width).toBeCloseTo(120, 0);
    
    // Check wordmark size
    const wordmark = page.locator('footer span:has-text("ELLIXORRR")');
    const wordmarkStyle = await wordmark.evaluate(el => {
      const style = window.getComputedStyle(el);
      return { fontSize: style.fontSize };
    });
    console.log('Tablet wordmark fontSize:', wordmarkStyle.fontSize);
    const fontSizePx = parseFloat(wordmarkStyle.fontSize);
    // ~64px on tablet
    expect(fontSizePx).toBeGreaterThan(50);
    expect(fontSizePx).toBeLessThan(80);
    
    // Check no horizontal overflow
    const bodyScrollWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyScrollWidth).toBeLessThanOrEqual(768);
  });

  test('Mobile (390px) - footer responsive layout', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);
    
    const emblem = page.locator('footer img').first();
    await expect(emblem).toBeVisible();
    const emblemBox = await emblem.boundingBox();
    console.log('Mobile emblem box:', emblemBox);
    expect(emblemBox?.width).toBeCloseTo(100, 0);
    
    // Check wordmark size
    const wordmark = page.locator('footer span:has-text("ELLIXORRR")');
    const wordmarkStyle = await wordmark.evaluate(el => {
      const style = window.getComputedStyle(el);
      return { fontSize: style.fontSize };
    });
    console.log('Mobile wordmark fontSize:', wordmarkStyle.fontSize);
    const fontSizePx = parseFloat(wordmarkStyle.fontSize);
    // ~38-44px on mobile
    expect(fontSizePx).toBeGreaterThan(30);
    expect(fontSizePx).toBeLessThan(50);
    
    // Check no horizontal overflow
    const bodyScrollWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyScrollWidth).toBeLessThanOrEqual(390);
  });
});