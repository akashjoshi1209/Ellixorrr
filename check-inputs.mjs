import { chromium } from 'playwright';

const BASE_URL = 'http://localhost:3000';
const pages = [
  { path: '/en', name: 'homepage' },
  { path: '/en/auth/login', name: 'auth-login' },
  { path: '/en/auth/register', name: 'auth-register' },
  { path: '/en/auth/forgot-password', name: 'auth-forgot-password' },
  { path: '/en/auth/reset-password', name: 'auth-reset-password' },
  { path: '/en/dashboard', name: 'dashboard' },
  { path: '/en/admin', name: 'admin' },
];

async function checkInputs() {
  const browser = await chromium.launch({ headless: true });
  
  for (const { path: pagePath, name } of pages) {
    const page = await browser.newPage();
    try {
      await page.goto(BASE_URL + pagePath, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(1000);
      
      const inputs = await page.evaluate(() => {
        const allInputs = document.querySelectorAll('input:not([type="hidden"])');
        const results = [];
        allInputs.forEach(input => {
          const id = input.id;
          const label = id ? document.querySelector(`label[for="${id}"]`) : null;
          const ariaLabel = input.getAttribute('aria-label');
          const ariaLabelledby = input.getAttribute('aria-labelledby');
          
          if (!label && !ariaLabel && !ariaLabelledby) {
            results.push({
              type: input.type,
              id: input.id,
              name: input.name,
              placeholder: input.placeholder,
              outerHTML: input.outerHTML.slice(0, 300)
            });
          }
        });
        return results;
      });
      
      if (inputs.length > 0) {
        console.log(`\n${name} (${BASE_URL + pagePath}): ${inputs.length} inputs without labels`);
        inputs.forEach((inp, i) => {
          console.log(`  ${i+1}. type="${inp.type}" id="${inp.id}" name="${inp.name}" placeholder="${inp.placeholder}"`);
          console.log(`     HTML: ${inp.outerHTML}`);
        });
      }
    } catch (e) {
      console.log(`\n${name}: ERROR - ${e.message}`);
    }
    await page.close();
  }
  
  await browser.close();
}

checkInputs().catch(console.error);