import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Auditoria Automatizada de Acessibilidade (WCAG 2.1 A/AA — axe-core)', () => {
  test('página de login SauceDemo não deve possuir violações críticas de acessibilidade', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const criticalOrSerious = results.violations.filter((v) =>
      ['critical', 'serious'].includes(v.impact || '')
    );

    if (criticalOrSerious.length > 0) {
      console.table(
        criticalOrSerious.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.length
        }))
      );
    }

    expect(criticalOrSerious, 'Violações críticas/sérias de WCAG detectadas').toEqual([]);
  });
});
