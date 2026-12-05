import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3000';
const REPORT_DIR = path.join(process.cwd(), 'design-audit-report');
const SCREENSHOTS_DIR = path.join(REPORT_DIR, 'screenshots');

// Create report directories
if (!fs.existsSync(REPORT_DIR)) fs.mkdirSync(REPORT_DIR, { recursive: true });
if (!fs.existsSync(SCREENSHOTS_DIR)) fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

const viewports = [
  { name: 'mobile', width: 375, height: 667 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'large-desktop', width: 1920, height: 1080 }
];

const pages = [
  { path: '/en', name: 'homepage' },
  { path: '/en/admin', name: 'admin' },
  { path: '/en/auth/login', name: 'auth-login' },
  { path: '/en/auth/register', name: 'auth-register' },
  { path: '/en/dashboard', name: 'dashboard' },
];

async function runDesignReview() {
  const browser = await chromium.launch({ headless: true });
  const results = {
    timestamp: new Date().toISOString(),
    phases: {},
    issues: [],
    designTokens: {},
    scores: {}
  };

  console.log('🎨 Starting Comprehensive Design Review...\n');

  // ============================================
  // PHASE 0: Mechanical Scan
  // ============================================
  console.log('📋 Phase 0: Mechanical Scan');
  const context = await browser.newContext();
  const page = await context.newPage();
  
  // Enable console logging
  page.on('console', msg => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      console.log(`  [${msg.type()}] ${msg.text()}`);
      results.issues.push({
        phase: 'mechanical',
        type: msg.type(),
        message: msg.text(),
        url: page.url()
      });
    }
  });

  page.on('pageerror', error => {
    console.log(`  [JS Error] ${error.message}`);
    results.issues.push({
      phase: 'mechanical',
      type: 'js-error',
      message: error.message,
      stack: error.stack,
      url: page.url()
    });
  });

  // Check for failed requests
  const failedRequests = [];
  page.on('response', response => {
    if (response.status() >= 400) {
      failedRequests.push({
        url: response.url(),
        status: response.status(),
        statusText: response.statusText()
      });
    }
  });

  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 30000 });
  
  results.phases.mechanical = {
    consoleErrors: results.issues.filter(i => i.phase === 'mechanical' && i.type === 'error').length,
    consoleWarnings: results.issues.filter(i => i.phase === 'mechanical' && i.type === 'warning').length,
    jsErrors: results.issues.filter(i => i.phase === 'mechanical' && i.type === 'js-error').length,
    failedRequests: failedRequests.length,
    failedRequestDetails: failedRequests
  };
  console.log(`  Console Errors: ${results.phases.mechanical.consoleErrors}`);
  console.log(`  Console Warnings: ${results.phases.mechanical.consoleWarnings}`);
  console.log(`  JS Errors: ${results.phases.mechanical.jsErrors}`);
  console.log(`  Failed Requests: ${results.phases.mechanical.failedRequests}\n`);

  // ============================================
  // PHASE 1: First Impression - Homepage
  // ============================================
  console.log('🎯 Phase 1: First Impression (Homepage)');
  await page.goto(BASE_URL + '/en', { waitUntil: 'networkidle', timeout: 30000 });
  
  // Take screenshot
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, 'homepage-first-impression.png'), fullPage: true });
  
  // Get page title and meta
  const title = await page.title();
  const metaDescription = await page.$eval('meta[name="description"]', el => el.content).catch(() => 'Missing');
  
  results.phases.firstImpression = {
    title,
    metaDescription,
    url: page.url(),
    screenshot: 'homepage-first-impression.png'
  };
  console.log(`  Title: ${title}`);
  console.log(`  Meta Description: ${metaDescription}\n`);

  // ============================================
  // PHASE 2: Design System Extraction
  // ============================================
  console.log('🎨 Phase 2: Design System Extraction');
  
  const designTokens = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    const tokens = {};
    
    // Extract CSS custom properties
    for (let i = 0; i < styles.length; i++) {
      const prop = styles[i];
      if (prop.startsWith('--')) {
        tokens[prop] = styles.getPropertyValue(prop).trim();
      }
    }
    
    // Get font families used
    const fontFamilies = new Set();
    document.querySelectorAll('*').forEach(el => {
      const computed = getComputedStyle(el);
      if (computed.fontFamily) fontFamilies.add(computed.fontFamily);
    });
    
    // Get colors used
    const colors = new Set();
    document.querySelectorAll('*').forEach(el => {
      const computed = getComputedStyle(el);
      ['color', 'backgroundColor', 'borderColor', 'fill', 'stroke'].forEach(prop => {
        const val = computed[prop];
        if (val && val !== 'rgba(0, 0, 0, 0)' && val !== 'transparent') colors.add(val);
      });
    });
    
    // Get spacing scale (margin/padding values)
    const spacing = new Set();
    document.querySelectorAll('*').forEach(el => {
      const computed = getComputedStyle(el);
      ['marginTop', 'marginRight', 'marginBottom', 'marginLeft', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'gap'].forEach(prop => {
        const val = computed[prop];
        if (val && val !== '0px') spacing.add(val);
      });
    });
    
    return {
      cssVariables: tokens,
      fontFamilies: Array.from(fontFamilies),
      colors: Array.from(colors),
      spacing: Array.from(spacing).sort((a, b) => parseFloat(a) - parseFloat(b))
    };
  });
  
  results.designTokens = designTokens;
  console.log(`  CSS Variables: ${Object.keys(designTokens.cssVariables).length}`);
  console.log(`  Font Families: ${designTokens.fontFamilies.length}`);
  console.log(`  Unique Colors: ${designTokens.colors.length}`);
  console.log(`  Spacing Values: ${designTokens.spacing.length}\n`);

  // ============================================
  // PHASE 3: Page-by-Page Visual Audit
  // ============================================
  console.log('📄 Phase 3: Page-by-Page Visual Audit');
  results.phases.pageAudit = {};
  
  for (const { path: pagePath, name } of pages) {
    console.log(`  Auditing ${name}...`);
    const pageResults = {
      url: BASE_URL + pagePath,
      viewports: {},
      accessibility: {},
      domStructure: {}
    };
    
    for (const viewport of viewports) {
      const vpContext = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
      const vpPage = await vpContext.newPage();
      
      try {
        await vpPage.goto(BASE_URL + pagePath, { waitUntil: 'networkidle', timeout: 30000 });
        await vpPage.waitForTimeout(500); // Let animations settle
        
        const screenshotPath = path.join(SCREENSHOTS_DIR, `${name}-${viewport.name}.png`);
        await vpPage.screenshot({ path: screenshotPath, fullPage: true });
        
        // Get DOM structure summary
        const domInfo = await vpPage.evaluate(() => {
          const elements = document.querySelectorAll('*');
          const tags = {};
          elements.forEach(el => {
            tags[el.tagName.toLowerCase()] = (tags[el.tagName.toLowerCase()] || 0) + 1;
          });
          return {
            totalElements: elements.length,
            tagCounts: tags,
            hasMain: !!document.querySelector('main'),
            hasHeader: !!document.querySelector('header'),
            hasFooter: !!document.querySelector('footer'),
            hasNav: !!document.querySelector('nav'),
            headingStructure: Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map(h => ({
              tag: h.tagName,
              text: h.textContent?.slice(0, 100)
            }))
          };
        });
        
        // Accessibility check
        const a11y = await vpPage.evaluate(() => {
          const issues = [];
          // Check for missing alt on images
          document.querySelectorAll('img:not([alt])').forEach(img => {
            issues.push({ type: 'missing-alt', element: img.outerHTML.slice(0, 200) });
          });
          // Check for form labels
          document.querySelectorAll('input:not([type="hidden"]):not([aria-label]):not([aria-labelledby])').forEach(input => {
            const id = input.id;
            const label = id ? document.querySelector(`label[for="${id}"]`) : null;
            if (!label) issues.push({ type: 'missing-label', element: input.outerHTML.slice(0, 200) });
          });
          // Check heading hierarchy
          const headings = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6'));
          let lastLevel = 0;
          headings.forEach(h => {
            const level = parseInt(h.tagName[1]);
            if (level > lastLevel + 1) {
              issues.push({ type: 'heading-skip', from: `h${lastLevel}`, to: `h${level}`, text: h.textContent?.slice(0, 50) });
            }
            lastLevel = level;
          });
          // Check color contrast (basic)
          return { issues: issues.length, details: issues };
        });
        
        pageResults.viewports[viewport.name] = {
          screenshot: `${name}-${viewport.name}.png`,
          width: viewport.width,
          height: viewport.height,
          domInfo,
          accessibility: a11y
        };
        
        console.log(`    ${viewport.name}: ${domInfo.totalElements} elements, ${a11y.issues} a11y issues`);
      } catch (error) {
        console.log(`    ${viewport.name}: ERROR - ${error.message}`);
        pageResults.viewports[viewport.name] = { error: error.message };
      }
      
      await vpContext.close();
    }
    
    results.phases.pageAudit[name] = pageResults;
  }
  console.log('');

  // ============================================
  // PHASE 4: Interaction Flow Review
  // ============================================
  console.log('🔄 Phase 4: Interaction Flow Review');
  const flowPage = await context.newPage();
  
  // Test navigation flow
  await flowPage.goto(BASE_URL + '/en', { waitUntil: 'networkidle' });
  
  // Check for interactive elements
  const interactionData = await flowPage.evaluate(() => {
    const buttons = document.querySelectorAll('button, a[role="button"], input[type="button"], input[type="submit"]');
    const links = document.querySelectorAll('a[href]');
    const inputs = document.querySelectorAll('input, textarea, select');
    const focusable = document.querySelectorAll('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])');
    
    return {
      buttons: buttons.length,
      links: links.length,
      inputs: inputs.length,
      focusableElements: focusable.length,
      hasSkipLink: !!document.querySelector('a[href="#main"], a[href="#content"], .skip-link'),
      focusStyles: Array.from(document.styleSheets).flatMap(sheet => {
        try {
          return Array.from(sheet.cssRules || []).filter(rule => 
            rule.selectorText && rule.selectorText.includes(':focus')
          ).map(rule => rule.cssText);
        } catch { return []; }
      })
    };
  });
  
  results.phases.interactionFlow = interactionData;
  console.log(`  Buttons: ${interactionData.buttons}`);
  console.log(`  Links: ${interactionData.links}`);
  console.log(`  Inputs: ${interactionData.inputs}`);
  console.log(`  Focusable Elements: ${interactionData.focusableElements}`);
  console.log(`  Has Skip Link: ${interactionData.hasSkipLink}\n`);

  // ============================================
  // PHASE 5: Cross-Page Consistency
  // ============================================
  console.log('🔍 Phase 5: Cross-Page Consistency Check');
  
  const consistencyData = await page.evaluate(() => {
    const pages = ['header', 'footer', 'nav'];
    const consistency = {};
    
    pages.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      if (elements.length > 0) {
        const first = elements[0];
        consistency[selector] = {
          count: elements.length,
          classes: first.className,
          outerHTML: first.outerHTML.slice(0, 500)
        };
      }
    });
    
    // Check for consistent spacing scale
    const spacingValues = new Set();
    document.querySelectorAll('*').forEach(el => {
      const computed = getComputedStyle(el);
      ['marginTop', 'marginBottom', 'paddingTop', 'paddingBottom', 'gap'].forEach(prop => {
        const val = computed[prop];
        if (val && val !== '0px') spacingValues.add(val);
      });
    });
    
    return {
      sharedComponents: consistency,
      spacingValues: Array.from(spacingValues).sort((a, b) => parseFloat(a) - parseFloat(b))
    };
  });
  
  results.phases.consistency = consistencyData;
  console.log(`  Shared Components: ${Object.keys(consistencyData.sharedComponents).length}`);
  console.log(`  Unique Spacing Values: ${consistencyData.spacingValues.length}\n`);

  // ============================================
  // PHASE 6: Compile Baseline Report & Scores
  // ============================================
  console.log('📊 Phase 6: Computing Scores');
  
  // Design Score Calculation
  let designScore = 100;
  let aiSlopScore = 0;
  
  // Deduct for mechanical issues
  designScore -= results.phases.mechanical.consoleErrors * 5;
  designScore -= results.phases.mechanical.jsErrors * 10;
  designScore -= results.phases.mechanical.failedRequests * 3;
  
  // Deduct for accessibility issues across pages
  let totalA11yIssues = 0;
  Object.values(results.phases.pageAudit).forEach(page => {
    Object.values(page.viewports).forEach(vp => {
      if (vp.accessibility) totalA11yIssues += vp.accessibility.issues;
    });
  });
  designScore -= Math.min(totalA11yIssues * 2, 30);
  
  // Deduct for missing skip link
  if (!interactionData.hasSkipLink) designScore -= 5;
  
  // AI Slop indicators
  const slopIndicators = [];
  if (designTokens.cssVariables['--font-family'] === undefined && designTokens.fontFamilies.length > 3) {
    slopIndicators.push('Too many font families without system');
    aiSlopScore += 15;
  }
  if (designTokens.colors.length > 30) {
    slopIndicators.push('Excessive color palette (>30 colors)');
    aiSlopScore += 20;
  }
  if (designTokens.spacing.length > 40) {
    slopIndicators.push('Inconsistent spacing scale (>40 values)');
    aiSlopScore += 15;
  }
  // Check for generic class names
  const genericClasses = await page.evaluate(() => {
    const classes = new Set();
    document.querySelectorAll('[class]').forEach(el => {
      el.classList.forEach(c => {
        if (/^(container|wrapper|box|card|item|content|section|div|flex|grid|col|row)-\d*$/.test(c)) {
          classes.add(c);
        }
      });
    });
    return Array.from(classes);
  });
  if (genericClasses.length > 10) {
    slopIndicators.push(`Generic utility-like class names: ${genericClasses.length}`);
    aiSlopScore += 10;
  }
  
  designScore = Math.max(0, designScore);
  aiSlopScore = Math.min(100, aiSlopScore);
  
  results.scores = {
    designScore,
    aiSlopScore,
    slopIndicators,
    totalA11yIssues,
    breakdown: {
      mechanical: 100 - (results.phases.mechanical.consoleErrors * 5) - (results.phases.mechanical.jsErrors * 10) - (results.phases.mechanical.failedRequests * 3),
      accessibility: 100 - Math.min(totalA11yIssues * 2, 30),
      consistency: 100 - Math.min(consistencyData.spacingValues.length * 0.5, 20),
      interaction: interactionData.hasSkipLink ? 100 : 95
    }
  };
  
  console.log(`  Design Score: ${designScore}/100`);
  console.log(`  AI Slop Score: ${aiSlopScore}/100 (lower is better)`);
  console.log(`  Slop Indicators: ${slopIndicators.length}\n`);

  // ============================================
  // PHASE 7: Triage Findings
  // ============================================
  console.log('🏷️ Phase 7: Triaging Findings');
  
  const triaged = {
    critical: [],
    high: [],
    medium: [],
    low: []
  };
  
  // Critical: JS errors, failed requests
  results.issues.filter(i => i.type === 'js-error' || (i.type === 'failed-request' && i.status >= 500)).forEach(issue => {
    triaged.critical.push({ ...issue, impact: 'Critical - Breaks functionality' });
  });
  
  // High: Console errors, accessibility blockers
  results.issues.filter(i => i.type === 'error').forEach(issue => {
    triaged.high.push({ ...issue, impact: 'High - Degrades experience' });
  });
  
  // Medium: Accessibility issues, missing skip link
  if (!interactionData.hasSkipLink) {
    triaged.medium.push({ type: 'missing-skip-link', impact: 'Medium - Keyboard navigation barrier' });
  }
  Object.values(results.phases.pageAudit).forEach(page => {
    Object.values(page.viewports).forEach(vp => {
      if (vp.accessibility?.details) {
        vp.accessibility.details.forEach(detail => {
          triaged.medium.push({ type: detail.type, page: page.url, impact: 'Medium - Accessibility', detail });
        });
      }
    });
  });
  
  // Low: Design inconsistencies, slop indicators
  slopIndicators.forEach(indicator => {
    triaged.low.push({ type: 'design-slop', indicator, impact: 'Low - Design quality' });
  });
  if (consistencyData.spacingValues.length > 30) {
    triaged.low.push({ type: 'spacing-inconsistency', count: consistencyData.spacingValues.length, impact: 'Low - Visual consistency' });
  }
  
  results.phases.triage = triaged;
  console.log(`  Critical: ${triaged.critical.length}`);
  console.log(`  High: ${triaged.high.length}`);
  console.log(`  Medium: ${triaged.medium.length}`);
  console.log(`  Low: ${triaged.low.length}\n`);

  // ============================================
  // PHASE 8: Fix Loop - Generate Fixes
  // ============================================
  console.log('🔧 Phase 8: Generating Fix Recommendations');
  
  const fixes = [];
  
  // Fix 1: Add skip link if missing
  if (!interactionData.hasSkipLink) {
    fixes.push({
      id: 'fix-skip-link',
      priority: 'high',
      description: 'Add skip-to-main-content link for keyboard accessibility',
      location: 'src/app/[locale]/layout.tsx',
      code: '<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-bone focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-charcoal">Skip to main content</a>',
      rationale: 'WCAG 2.4.1 - Bypass Blocks'
    });
  }
  
  // Fix 2: Consolidate spacing scale
  if (consistencyData.spacingValues.length > 20) {
    fixes.push({
      id: 'fix-spacing-scale',
      priority: 'medium',
      description: 'Consolidate spacing values to a consistent 8px base scale',
      location: 'src/app/globals.css / tailwind.config.ts',
      rationale: 'Reduce visual noise, improve consistency'
    });
  }
  
  // Fix 3: Reduce color palette
  if (designTokens.colors.length > 20) {
    fixes.push({
      id: 'fix-color-palette',
      priority: 'medium',
      description: 'Audit and reduce color palette to semantic tokens (primary, secondary, accent, neutral, semantic)',
      location: 'src/app/globals.css',
      rationale: 'Too many arbitrary colors indicate design system gaps'
    });
  }
  
  // Fix 4: Fix console errors
  results.issues.filter(i => i.type === 'error').forEach((issue, idx) => {
    fixes.push({
      id: `fix-console-error-${idx}`,
      priority: 'high',
      description: `Fix console error: ${issue.message.slice(0, 100)}`,
      location: 'Check browser console for source',
      rationale: 'Console errors indicate runtime issues'
    });
  });
  
  // Fix 5: Fix JS errors
  results.issues.filter(i => i.type === 'js-error').forEach((issue, idx) => {
    fixes.push({
      id: `fix-js-error-${idx}`,
      priority: 'critical',
      description: `Fix JavaScript error: ${issue.message.slice(0, 100)}`,
      location: issue.stack?.split('\n')[1]?.trim() || 'Unknown',
      rationale: 'JS errors break functionality'
    });
  });
  
  // Fix 6: Heading hierarchy
  const headingIssues = [];
  Object.values(results.phases.pageAudit).forEach(page => {
    Object.values(page.viewports).forEach(vp => {
      if (vp.accessibility?.details) {
        vp.accessibility.details.filter(d => d.type === 'heading-skip').forEach(d => {
          headingIssues.push({ ...d, page: page.url });
        });
      }
    });
  });
  if (headingIssues.length > 0) {
    fixes.push({
      id: 'fix-heading-hierarchy',
      priority: 'high',
      description: `Fix heading hierarchy skips (${headingIssues.length} instances)`,
      location: 'Various page components',
      details: headingIssues,
      rationale: 'WCAG 1.3.1 - Info and Relationships'
    });
  }
  
  // Fix 7: Missing alt text
  const altIssues = [];
  Object.values(results.phases.pageAudit).forEach(page => {
    Object.values(page.viewports).forEach(vp => {
      if (vp.accessibility?.details) {
        vp.accessibility.details.filter(d => d.type === 'missing-alt').forEach(d => {
          altIssues.push({ ...d, page: page.url });
        });
      }
    });
  });
  if (altIssues.length > 0) {
    fixes.push({
      id: 'fix-missing-alt',
      priority: 'high',
      description: `Add alt text to ${altIssues.length} images`,
      location: 'Various components',
      details: altIssues,
      rationale: 'WCAG 1.1.1 - Non-text Content'
    });
  }
  
  // Fix 8: Missing form labels
  const labelIssues = [];
  Object.values(results.phases.pageAudit).forEach(page => {
    Object.values(page.viewports).forEach(vp => {
      if (vp.accessibility?.details) {
        vp.accessibility.details.filter(d => d.type === 'missing-label').forEach(d => {
          labelIssues.push({ ...d, page: page.url });
        });
      }
    });
  });
  if (labelIssues.length > 0) {
    fixes.push({
      id: 'fix-missing-labels',
      priority: 'high',
      description: `Add labels to ${labelIssues.length} form inputs`,
      location: 'Auth forms, contact forms',
      details: labelIssues,
      rationale: 'WCAG 3.3.2 - Labels or Instructions'
    });
  }
  
  results.phases.fixes = fixes;
  console.log(`  Generated ${fixes.length} fix recommendations\n`);

  // ============================================
  // Apply Automated Fixes Where Possible
  // ============================================
  console.log('⚡ Phase 8b: Applying Automated Fixes');
  
  // Fix skip link in layout.tsx
  if (!interactionData.hasSkipLink) {
    try {
      const layoutPath = path.join(process.cwd(), 'src/app/[locale]/layout.tsx');
      let layoutContent = fs.readFileSync(layoutPath, 'utf-8');
      
      // Check if skip link already exists
      if (!layoutContent.includes('Skip to main') && !layoutContent.includes('skip-link')) {
        // Add skip link after opening body tag
        layoutContent = layoutContent.replace(
          /(<body[^>]*>)/,
          '$1\n      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-bone focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-charcoal">Skip to main content</a>'
        );
        fs.writeFileSync(layoutPath, layoutContent);
        console.log('  ✅ Added skip link to layout.tsx');
        results.phases.appliedFixes = results.phases.appliedFixes || [];
        results.phases.appliedFixes.push('skip-link');
      }
    } catch (e) {
      console.log(`  ⚠️ Could not apply skip link fix: ${e.message}`);
    }
  }
  
  // Fix missing alt on images - we'll note which ones need fixing
  if (altIssues.length > 0) {
    console.log(`  📝 ${altIssues.length} images need alt text (manual fix required)`);
  }
  
  // Fix missing form labels - note which ones need fixing
  if (labelIssues.length > 0) {
    console.log(`  📝 ${labelIssues.length} form inputs need labels (manual fix required)`);
  }
  
  console.log('');

  // ============================================
  // PHASE 9: Final Design Audit (Re-run after fixes)
  // ============================================
  console.log('🔄 Phase 9: Final Design Audit (Post-Fix Verification)');
  
  // Reload page and re-check
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  
  const finalCheck = await page.evaluate(() => {
    const hasSkipLink = !!document.querySelector('a[href="#main"], a[href="#content"], .skip-link');
    const focusableCount = document.querySelectorAll('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])').length;
    const imagesWithoutAlt = document.querySelectorAll('img:not([alt])').length;
    const inputsWithoutLabels = document.querySelectorAll('input:not([type="hidden"]):not([aria-label]):not([aria-labelledby])').length;
    
    return {
      hasSkipLink,
      focusableCount,
      imagesWithoutAlt,
      inputsWithoutLabels
    };
  });
  
  results.phases.finalAudit = {
    skipLinkFixed: finalCheck.hasSkipLink,
    remainingImagesWithoutAlt: finalCheck.imagesWithoutAlt,
    remainingInputsWithoutLabels: finalCheck.inputsWithoutLabels,
    focusableElements: finalCheck.focusableCount
  };
  
  console.log(`  Skip Link: ${finalCheck.hasSkipLink ? '✅ Fixed' : '❌ Still Missing'}`);
  console.log(`  Images Without Alt: ${finalCheck.imagesWithoutAlt}`);
  console.log(`  Inputs Without Labels: ${finalCheck.inputsWithoutLabels}\n`);

  // ============================================
  // PHASE 10: Write Detailed Report
  // ============================================
  console.log('📝 Phase 10: Writing Detailed Report');
  
  const reportPath = path.join(REPORT_DIR, `design-audit-ellixorrr-${Date.now()}.md`);
  const report = generateReport(results);
  fs.writeFileSync(reportPath, report);
  console.log(`  Report written to: ${reportPath}\n`);
  
  // Also save JSON for programmatic access
  const jsonPath = path.join(REPORT_DIR, `design-audit-ellixorrr-${Date.now()}.json`);
  fs.writeFileSync(jsonPath, JSON.stringify(results, null, 2));
  console.log(`  JSON data written to: ${jsonPath}\n`);

  await browser.close();
  
  console.log('✅ Design Review Complete!');
  console.log(`📊 Final Scores: Design ${results.scores.designScore}/100 | AI Slop ${results.scores.aiSlopScore}/100`);
  console.log(`📁 Report: ${reportPath}`);
  
  return results;
}

function generateReport(results) {
  const { phases, scores, designTokens, issues } = results;
  
  let md = `# Design Audit Report: ellixorrr\n\n`;
  md += `**Generated:** ${results.timestamp}\n`;
  md += `**URL:** ${BASE_URL}\n\n`;
  
  md += `## Executive Summary\n\n`;
  md += `| Metric | Score | Status |\n`;
  md += `|--------|-------|--------|\n`;
  md += `| Design Score | ${scores.designScore}/100 | ${scores.designScore >= 80 ? '✅ Good' : scores.designScore >= 60 ? '⚠️ Needs Work' : '❌ Poor'} |\n`;
  md += `| AI Slop Score | ${scores.aiSlopScore}/100 | ${scores.aiSlopScore <= 20 ? '✅ Low' : scores.aiSlopScore <= 50 ? '⚠️ Moderate' : '❌ High'} |\n`;
  md += `| Accessibility Issues | ${scores.totalA11yIssues} | ${scores.totalA11yIssues === 0 ? '✅ Clean' : '⚠️ Has Issues'} |\n`;
  md += `| Console Errors | ${phases.mechanical.consoleErrors} | ${phases.mechanical.consoleErrors === 0 ? '✅ Clean' : '❌ Has Errors'} |\n`;
  md += `| JS Errors | ${phases.mechanical.jsErrors} | ${phases.mechanical.jsErrors === 0 ? '✅ Clean' : '❌ Has Errors'} |\n\n`;
  
  md += `## Phase 0: Mechanical Scan\n\n`;
  md += `| Check | Count |\n`;
  md += `|-------|-------|\n`;
  md += `| Console Errors | ${phases.mechanical.consoleErrors} |\n`;
  md += `| Console Warnings | ${phases.mechanical.consoleWarnings} |\n`;
  md += `| JavaScript Errors | ${phases.mechanical.jsErrors} |\n`;
  md += `| Failed Requests | ${phases.mechanical.failedRequests} |\n\n`;
  
  if (phases.mechanical.failedRequestDetails.length > 0) {
    md += `### Failed Requests\n\n`;
    phases.mechanical.failedRequestDetails.forEach(req => {
      md += `- **${req.status} ${req.statusText}** - ${req.url}\n`;
    });
    md += `\n`;
  }
  
  md += `## Phase 1: First Impression\n\n`;
  md += `- **Title:** ${phases.firstImpression.title}\n`;
  md += `- **Meta Description:** ${phases.firstImpression.metaDescription}\n`;
  md += `- **URL:** ${phases.firstImpression.url}\n\n`;
  
  md += `## Phase 2: Design System Extraction\n\n`;
  md += `### CSS Custom Properties (${Object.keys(designTokens.cssVariables).length})\n\n`;
  md += `| Variable | Value |\n`;
  md += `|----------|-------|\n`;
  Object.entries(designTokens.cssVariables).slice(0, 50).forEach(([key, value]) => {
    md += `| \`${key}\` | ${value} |\n`;
  });
  if (Object.keys(designTokens.cssVariables).length > 50) {
    md += `| ... | ${Object.keys(designTokens.cssVariables).length - 50} more |\n`;
  }
  md += `\n`;
  
  md += `### Font Families (${designTokens.fontFamilies.length})\n\n`;
  designTokens.fontFamilies.forEach(f => md += `- ${f}\n`);
  md += `\n`;
  
  md += `### Color Palette (${designTokens.colors.length} unique colors)\n\n`;
  md += `⚠️ **${designTokens.colors.length > 20 ? 'HIGH' : designTokens.colors.length > 10 ? 'MODERATE' : 'LOW'}** - ${designTokens.colors.length > 20 ? 'Excessive palette suggests missing design system' : 'Reasonable palette size'}\n\n`;
  designTokens.colors.slice(0, 30).forEach(c => md += `- \`${c}\`\n`);
  if (designTokens.colors.length > 30) md += `- ... and ${designTokens.colors.length - 30} more\n`;
  md += `\n`;
  
  md += `### Spacing Scale (${designTokens.spacing.length} unique values)\n\n`;
  md += `⚠️ **${designTokens.spacing.length > 30 ? 'HIGH' : designTokens.spacing.length > 15 ? 'MODERATE' : 'LOW'}** - ${designTokens.spacing.length > 30 ? 'Inconsistent spacing suggests no spacing system' : 'Reasonable spacing scale'}\n\n`;
  designTokens.spacing.slice(0, 40).forEach(s => md += `- \`${s}\`\n`);
  if (designTokens.spacing.length > 40) md += `- ... and ${designTokens.spacing.length - 40} more\n`;
  md += `\n`;
  
  md += `## Phase 3: Page-by-Page Visual Audit\n\n`;
  Object.entries(phases.pageAudit).forEach(([name, page]) => {
    md += `### ${name} (${page.url})\n\n`;
    md += `| Viewport | Elements | A11y Issues | Screenshot |\n`;
    md += `|----------|----------|-------------|------------|\n`;
    Object.entries(page.viewports).forEach(([vp, data]) => {
      if (data.error) {
        md += `| ${vp} | ERROR | - | ${data.error} |\n`;
      } else {
        md += `| ${vp} | ${data.domInfo.totalElements} | ${data.accessibility.issues} | ${data.screenshot} |\n`;
      }
    });
    md += `\n`;
    
    // Heading structure
    const desktop = page.viewports.desktop;
    if (desktop && desktop.domInfo?.headingStructure) {
      md += `#### Heading Structure (Desktop)\n\n`;
      desktop.domInfo.headingStructure.forEach(h => {
        md += `- **${h.tag}**: ${h.text}\n`;
      });
      md += `\n`;
    }
    
    // Accessibility issues
    const allA11yIssues = [];
    Object.values(page.viewports).forEach(vp => {
      if (vp.accessibility?.details) {
        vp.accessibility.details.forEach(d => allA11yIssues.push(d));
      }
    });
    
    if (allA11yIssues.length > 0) {
      md += `#### Accessibility Issues\n\n`;
      const byType = {};
      allA11yIssues.forEach(d => {
        byType[d.type] = (byType[d.type] || 0) + 1;
      });
      Object.entries(byType).forEach(([type, count]) => {
        md += `- **${type}**: ${count} instances\n`;
      });
      md += `\n`;
    }
  });
  
  md += `## Phase 4: Interaction Flow Review\n\n`;
  md += `| Element Type | Count |\n`;
  md += `|--------------|-------|\n`;
  md += `| Buttons | ${phases.interactionFlow.buttons} |\n`;
  md += `| Links | ${phases.interactionFlow.links} |\n`;
  md += `| Form Inputs | ${phases.interactionFlow.inputs} |\n`;
  md += `| Focusable Elements | ${phases.interactionFlow.focusableElements} |\n`;
  md += `| Skip Link Present | ${phases.interactionFlow.hasSkipLink ? '✅ Yes' : '❌ No'} |\n\n`;
  
  md += `## Phase 5: Cross-Page Consistency\n\n`;
  md += `### Shared Components\n\n`;
  Object.entries(phases.consistency.sharedComponents).forEach(([name, data]) => {
    md += `- **${name}**: ${data.count} instance(s)\n`;
  });
  md += `\n`;
  
  md += `### Spacing Values Across Pages (${phases.consistency.spacingValues.length} unique)\n\n`;
  phases.consistency.spacingValues.slice(0, 30).forEach(s => md += `- \`${s}\`\n`);
  if (phases.consistency.spacingValues.length > 30) md += `- ... and ${phases.consistency.spacingValues.length - 30} more\n`;
  md += `\n`;
  
  md += `## Phase 6: Scores Breakdown\n\n`;
  md += `| Category | Score |\n`;
  md += `|----------|-------|\n`;
  Object.entries(scores.breakdown).forEach(([cat, score]) => {
    md += `| ${cat} | ${Math.round(score)}/100 |\n`;
  });
  md += `\n`;
  
  md += `### AI Slop Indicators\n\n`;
  if (scores.slopIndicators.length > 0) {
    scores.slopIndicators.forEach(indicator => md += `- ⚠️ ${indicator}\n`);
  } else {
    md += `✅ No significant AI slop indicators detected\n`;
  }
  md += `\n`;
  
  md += `## Phase 7: Triaged Findings\n\n`;
  Object.entries(phases.triage).forEach(([severity, findings]) => {
    if (findings.length > 0) {
      md += `### ${severity.charAt(0).toUpperCase() + severity.slice(1)} (${findings.length})\n\n`;
      findings.forEach(f => {
        md += `- **${f.type || f.indicator || 'Issue'}**: ${f.impact || f.message || JSON.stringify(f).slice(0, 200)}\n`;
      });
      md += `\n`;
    }
  });
  
  md += `## Phase 8: Fix Recommendations\n\n`;
  phases.fixes.forEach((fix, idx) => {
    md += `### Fix ${idx + 1}: ${fix.id}\n\n`;
    md += `- **Priority:** ${fix.priority.toUpperCase()}\n`;
    md += `- **Description:** ${fix.description}\n`;
    md += `- **Location:** ${fix.location}\n`;
    md += `- **Rationale:** ${fix.rationale}\n`;
    if (fix.code) md += `- **Code:**\n\`\`\`tsx\n${fix.code}\n\`\`\`\n`;
    if (fix.details) {
      md += `- **Details:**\n`;
      fix.details.slice(0, 5).forEach(d => md += `  - ${JSON.stringify(d).slice(0, 200)}\n`);
      if (fix.details.length > 5) md += `  - ... and ${fix.details.length - 5} more\n`;
    }
    md += `\n`;
  });
  
  md += `## Phase 9: Applied Fixes\n\n`;
  if (phases.appliedFixes && phases.appliedFixes.length > 0) {
    phases.appliedFixes.forEach(fix => md += `- ✅ ${fix}\n`);
  } else {
    md += `No automated fixes applied (manual intervention required for most issues)\n`;
  }
  md += `\n`;
  
  md += `## Phase 10: Final Audit Results\n\n`;
  md += `| Check | Status |\n`;
  md += `|-------|--------|\n`;
  md += `| Skip Link | ${phases.finalAudit.skipLinkFixed ? '✅ Fixed' : '❌ Missing'} |\n`;
  md += `| Images Without Alt | ${phases.finalAudit.remainingImagesWithoutAlt} |\n`;
  md += `| Inputs Without Labels | ${phases.finalAudit.remainingInputsWithoutLabels} |\n`;
  md += `| Focusable Elements | ${phases.finalAudit.focusableElements} |\n\n`;
  
  md += `## Screenshots\n\n`;
  md += `All screenshots saved to: \`design-audit-report/screenshots/\`\n\n`;
  md += `Key screenshots:\n`;
  md += `- \`homepage-first-impression.png\` - Initial page load\n`;
  pages.forEach(p => {
    viewports.forEach(vp => {
      md += `- \`${p.name}-${vp.name}.png\` - ${p.name} at ${vp.name}\n`;
    });
  });
  
  md += `\n---\n\n`;
  md += `*Report generated by automated design review script*\n`;
  
  return md;
}

runDesignReview().catch(console.error);