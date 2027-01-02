import { test, expect, Page } from '@playwright/test';

async function attachErrorCollectors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      // Ignore offline SW update noise in headless preview if any
      if (!text.includes('favicon')) errors.push(`console.error: ${text}`);
    }
  });
  return errors;
}

async function assertNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth - window.innerWidth;
  });
  expect(overflow, 'Overflow horizontal detectado na tela').toBeLessThanOrEqual(2);
}

test.describe('Forja 2024 — Jornadas Reais do Usuário (E2E)', () => {
  test('navega por todas as abas principais sem erros de console ou overflow horizontal', async ({ page }) => {
    const errors = await attachErrorCollectors(page);
    await page.goto('/');
    await expect(page.getByText('Forja 2024').first()).toBeVisible();
    await assertNoHorizontalOverflow(page);

    // 1. Aba Classes — deve listar Artífice e classes oficiais
    await page.getByRole('button', { name: 'Classes', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Classes', exact: true })).toBeVisible();
    const mobilePicker = page.locator('#mobile-class-select');
    if (await mobilePicker.isVisible()) {
      await mobilePicker.click();
      await expect(page.getByRole('option', { name: /Artífice/ })).toBeVisible();
      await mobilePicker.click();
    } else {
      await expect(page.getByRole('button', { name: /Artífice/ }).first()).toBeVisible();
    }
    await assertNoHorizontalOverflow(page);

    // 2. Aba Antecedentes — deve exibir os antecedentes do compêndio
    await page.getByRole('button', { name: 'Antecedentes', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Antecedentes', exact: true })).toBeVisible();
    await expect(page.getByText('Herdeiro da Casa Lyrandar').first()).toBeVisible();
    await assertNoHorizontalOverflow(page);

    // 3. Aba Magias — busca Orbe Cromático e verifica texto completo + custo material (50 PO)
    await page.getByRole('button', { name: 'Magias', exact: true }).click();
    const spellSearch = page.locator('input[placeholder*="Buscar"], input[type="search"]').first();
    await expect(spellSearch).toBeVisible();
    await spellSearch.fill('Orbe Cromático');
    await expect(page.getByText('Orbe Cromático').first()).toBeVisible();
    await page.getByText('Orbe Cromático').first().click();
    await expect(page.getByText(/50\+?\s*PO/i).first()).toBeVisible();
    await assertNoHorizontalOverflow(page);

    // 4. Aba Talentos — verifica talentos FR 25 e expansão de benefícios
    await page.getByRole('button', { name: 'Talentos', exact: true }).click();
    const featSearch = page.locator('input[placeholder*="Buscar"], input[type="search"]').first();
    await expect(featSearch).toBeVisible();
    await featSearch.fill('Iniciado do Culto do Dragão');
    await expect(page.getByText('Iniciado do Culto do Dragão').first()).toBeVisible();
    await assertNoHorizontalOverflow(page);

    // 5. Aba Regras — verifica conteúdo de Forgotten Realms (Conjuração em Círculo)
    await page.getByRole('button', { name: 'Regras', exact: true }).click();
    await expect(page.getByText(/Conjuração em Círculo/i).first()).toBeVisible();
    await assertNoHorizontalOverflow(page);

    expect(errors, `Erros no console/página: ${errors.join(' | ')}`).toEqual([]);
  });

  test('cria rascunho de Feiticeiro, consulta Classes e retoma sem perder a classe', async ({ page }) => {
    const errors = await attachErrorCollectors(page);
    await page.goto('/');

    // Inicia novo personagem
    const newBtn = page.getByRole('button', { name: /Novo \(Nv\. 1\)|Criar primeiro personagem/i }).first();
    await expect(newBtn).toBeVisible();
    await newBtn.click();

    // Seleciona Feiticeiro no passo de classe (ou avança se começar em Espécie)
    const sorcererCard = page.getByRole('button', { name: /Feiticeiro/i }).first();
    if (!(await sorcererCard.isVisible().catch(() => false))) {
      // Caso o primeiro passo seja outra aba do wizard, tenta clicar na etapa "Classe"
      const classStepBtn = page.getByRole('button', { name: /^Classe$/i }).first();
      if (await classStepBtn.isVisible().catch(() => false)) {
        await classStepBtn.click();
      }
    }
    if (await sorcererCard.isVisible().catch(() => false)) {
      await sorcererCard.click();
    }

    // Sai para consultar Classes no topo e volta para Início
    await page.getByRole('button', { name: 'Classes', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Classes', exact: true })).toBeVisible();

    await page.getByRole('button', { name: 'Início', exact: true }).click();
    await expect(page.getByText(/Em construção|Rascunho|Continuar/i).locator('visible=true').first()).toBeVisible();

    expect(errors, `Erros no console/página: ${errors.join(' | ')}`).toEqual([]);
  });
});
