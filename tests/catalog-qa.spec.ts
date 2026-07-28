import { expect, test } from "@playwright/test";

const screens = [
  { name: "wide", width: 1600, height: 1000 },
  { name: "wide-medium", width: 1600, height: 900 },
  { name: "wide-short", width: 1850, height: 768 },
  { name: "desktop", width: 1366, height: 768 },
  { name: "mobile", width: 412, height: 915 },
  { name: "mobile-short", width: 390, height: 844 },
];

for (const screen of screens) {
  test(`fixed layouts at ${screen.name}`, async ({ page }) => {
    await page.setViewportSize({ width: screen.width, height: screen.height });
    for (const route of ["fittings", "fittings-s68", "fittings-s62", "quote"] as const) {
      const path = route === "fittings-s68"
        ? "/fittings/s68"
        : route === "fittings-s62"
          ? "/fittings/s62"
          : `/${route}`;
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      const metrics = await page.evaluate(() => ({
        bodyWidth: document.body.scrollWidth,
        bodyHeight: document.body.scrollHeight,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
      }));
      expect(metrics.bodyWidth).toBeLessThanOrEqual(metrics.viewportWidth);
      expect(metrics.bodyHeight).toBeLessThanOrEqual(metrics.viewportHeight);
      await expect(page.getByAltText("ISO 9001")).toHaveCount(0);

      if (route === "fittings" && screen.width >= 1024) {
        const geometry = await page.locator("[data-product-card]").evaluateAll((cards) =>
          cards.map((card) => {
            const box = card.getBoundingClientRect();
            return { left: box.left, right: box.right, top: box.top, bottom: box.bottom, width: box.width, height: box.height };
          }),
        );
        expect(geometry.length).toBeGreaterThan(0);
        for (const box of geometry) expect(Math.abs(box.width - box.height)).toBeLessThanOrEqual(1);
        for (let first = 0; first < geometry.length; first += 1) {
          for (let second = first + 1; second < geometry.length; second += 1) {
            const a = geometry[first];
            const b = geometry[second];
            const overlapWidth = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
            const overlapHeight = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
            expect(overlapWidth * overlapHeight).toBeLessThanOrEqual(1);
          }
        }
      }
      if (route === "fittings-s68" && screen.width >= 1024) {
        const related = await page.locator("[data-related-card]").evaluateAll((cards) =>
          cards.map((card) => {
            const box = card.getBoundingClientRect();
            return { left: box.left, top: box.top, right: box.right, bottom: box.bottom, width: box.width, height: box.height };
          }),
        );
        const workbench = await page.locator("[data-overview-workbench]").evaluate((element) => {
          const box = element.getBoundingClientRect();
          return { top: box.top, right: box.right, bottom: box.bottom };
        });
        const config = await page.locator("[data-config-panel]").evaluate((element) => {
          const box = element.getBoundingClientRect();
          return { left: box.left, right: box.right };
        });
        const stage = await page.locator("[data-comparison-stage]").evaluate((element) => {
          const box = element.getBoundingClientRect();
          const style = window.getComputedStyle(element);
          return {
            left: box.left,
            right: box.right,
            borderTop: style.borderTopWidth,
            borderRadius: style.borderRadius,
          };
        });
        expect(related).toHaveLength(8);
        expect(new Set(related.map((box) => Math.round(box.top))).size).toBe(1);
        for (const box of related) {
          expect(box.top).toBeGreaterThanOrEqual(workbench.top);
          expect(box.bottom).toBeLessThanOrEqual(workbench.bottom + 1);
        }
        expect(related.at(-1)!.width).toBeGreaterThan(related[0].width);
        expect(Math.abs(Math.max(...related.map((box) => box.bottom)) - workbench.bottom)).toBeLessThanOrEqual(2);
        expect(config.right).toBeLessThanOrEqual(stage.left + 1);
        expect(stage.borderTop).toBe("0px");
        expect(stage.borderRadius).toBe("0px");
      }
      await page.screenshot({
        path: `.codex/qa-catalog/${screen.name}-${route}.png`,
        fullPage: false,
      });
    }
  });
}

test("catalog families, deep links and locale persist", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  const familyCodes: Record<string, string[]> = {
    straight: ["S62", "S63", "S66", "S68", "S68W", "S74", "S75", "S74F", "S74M"],
    elbows: ["S65", "S69", "S70"],
    tees: ["S64", "S64R", "S71C", "S72C"],
    crosses: ["S102"],
    adapters: ["S67", "S39F", "S39M"],
    components: ["S60", "S61", "S108", "S121", "F300"],
  };
  for (const [family, codes] of Object.entries(familyCodes)) {
    await page.goto(`/fittings?family=${family}`);
    for (const code of codes) await expect(page.getByText(code, { exact: true }).first()).toBeVisible();
  }

  await page.goto("/fittings?family=elbows&product=s69");
  await expect(page.getByText("S69", { exact: true }).first()).toBeVisible();
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Double ferrule, part by part." })).toBeVisible();
  await page.goto("/fittings/s68");
  await expect(page.getByRole("heading", { name: "S68", exact: true })).toBeVisible();
});

test("all fitting product routes expose their detail experience", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  const codes = [
    "S62", "S63", "S66", "S68", "S68W", "S74", "S75", "S74F", "S74M",
    "S65", "S69", "S70", "S64", "S64R", "S71C", "S72C",
    "S102", "S67", "S39F", "S39M", "S60", "S61", "S108", "S121", "F300",
  ];
  for (const code of codes) {
    await page.goto(`/fittings/${code.toLowerCase()}`);
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("heading", { name: code, exact: true })).toBeVisible();
    const metrics = await page.evaluate(() => ({
      bodyWidth: document.body.scrollWidth,
      bodyHeight: document.body.scrollHeight,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    }));
    expect(metrics.bodyWidth).toBeLessThanOrEqual(metrics.viewportWidth);
    expect(metrics.bodyHeight).toBeLessThanOrEqual(metrics.viewportHeight);
    if (code === "F300") {
      await expect(page.getByText("ANSI · Polegada", { exact: true })).toBeVisible();
      await expect(page.getByRole("button", { name: "Milímetro", exact: true })).toHaveCount(0);
    } else {
      await expect(page.getByRole("button", { name: "Polegada", exact: true })).toBeVisible();
      await expect(page.getByRole("button", { name: "Milímetro", exact: true })).toBeVisible();
    }

    if (code !== "S68") {
      await expect(page.getByRole("slider")).toBeVisible();
      const paths = await page.locator("[data-comparison-stage] img").evaluateAll((images) => images.map((image) => decodeURIComponent(image.getAttribute("src") ?? "")));
      expect(paths.some((path) => path.includes(`/products/${code.toLowerCase()}/product.png`))).toBeTruthy();
      expect(paths.some((path) => path.includes(`/products/${code.toLowerCase()}/drawing.png`))).toBeTruthy();
      await page.getByRole("button", { name: /Dimensões|Dimensions|Dimensiones/, exact: true }).click();
      if (code === "F300") {
        await expect(page.getByText("ANSI · Polegada", { exact: true })).toBeVisible();
      } else {
        await expect(page.getByRole("button", { name: "Polegada", exact: true })).toBeVisible();
        await expect(page.getByRole("button", { name: "Milímetro", exact: true })).toBeVisible();
      }
      await expect(page.locator("tbody tr").first()).toBeVisible();
      await expect(page.locator("tbody tr").first().getByRole("button")).toBeVisible();
    }
  }
});

test("dimension rows add one item directly to the quote", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });

  await page.goto("/fittings/s62");
  await page.getByRole("button", { name: "Dimensões", exact: true }).click();
  await page.locator("tbody tr").first().getByRole("button", { name: /Adicionar uma unidade/ }).click();

  await page.goto("/fittings/s68");
  await page.getByRole("button", { name: "Dimensões", exact: true }).click();
  const s68Row = page.locator("tbody tr").first();
  await s68Row.getByRole("button", { name: /Adicionar uma unidade/ }).click();
  await expect(s68Row).toContainText("1");
  await s68Row.getByRole("button", { name: /Adicionar uma unidade/ }).click();
  await expect(s68Row).toContainText("2");
  await s68Row.getByRole("button", { name: /Remover uma unidade/ }).click();
  await expect(s68Row).toContainText("1");

  await page.goto("/quote");
  await expect(page.getByText(/S62 1\/16 OD/)).toBeVisible();
  await expect(page.getByText(/S68 1\/8 OD X 1\/8 NPT/)).toBeVisible();
  await expect(page.getByLabel("Quantidade")).toHaveCount(2);
  await expect(page.getByLabel("Quantidade").first()).toHaveValue("1");
  await expect(page.getByLabel("Quantidade").nth(1)).toHaveValue("1");
});

test("quote composer preserves origin and validates editable delivery fields", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/valves/s400");
  await page.locator('a[href="/quote"]').click();
  await page.waitForURL("**/quote");

  await expect(
    page.getByRole("link", { name: /Continuar selecionando|Keep selecting|Seguir seleccionando/ }),
  ).toHaveAttribute("href", "/valves/s400");

  await page.goto("/fittings/s68");
  await page.getByRole("button", { name: /Adicionar à cotação|Add to quote/ }).click();
  await page.goto("/quote");

  await expect(page.locator("section").first().locator("img")).toHaveCount(1);
  const emailInputs = page.locator('input[type="email"]');
  await emailInputs.nth(0).fill("gestor@outro-dominio.com");
  await expect(emailInputs.nth(0)).toHaveValue("gestor@outro-dominio.com");

  await page.locator('input[type="tel"]').fill("11987654321");
  await expect(page.locator('input[type="tel"]')).toHaveValue("(11) 98765-4321");
  await expect(page.locator("select").first().locator("option")).toHaveCount(28);

  await page.locator("summary").click();
  const pressure = page.locator("details input").first();
  await pressure.fill("abc12,5xyz");
  await expect(pressure).toHaveValue("12,5");

  await expect(page.locator("html")).toHaveJSProperty("scrollWidth", 1366);
  await expect(page.locator("html")).toHaveJSProperty("scrollHeight", 768);
});

test("generic fitting variants remain distinct in the quote", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/fittings/s62");
  await expect(page.getByLabel("Material")).toHaveValue("ss316l");
  await page.getByRole("button", { name: "Adicionar à cotação" }).click();
  await page.getByLabel("Material").selectOption("copper");
  await page.getByRole("button", { name: "Adicionado à lista" }).click();
  await page.goto("/quote");
  await expect(page.getByText(/S62 1\/16 OD/)).toHaveCount(2);
  await expect(page.getByText(/Inox 316L/)).toBeVisible();
  await expect(page.getByText(/Cobre/)).toBeVisible();
});

test("F300 preserves tube and flange dimensions in the quote", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/fittings/f300");
  await expect(page.getByText("ANSI · Polegada", { exact: true })).toBeVisible();
  await page.getByLabel("Tubo OD").selectOption("1/2");
  await page.getByLabel("Flange NPS").selectOption("2");
  await page.getByLabel("Classe").selectOption("150");
  await page.getByRole("button", { name: "Adicionar à cotação" }).click();
  await page.goto("/quote");
  await expect(page.getByText(/F300 · .*Flange/i)).toBeVisible();
  await expect(page.getByText("F300 · F 150 1/2", { exact: true })).toBeVisible();
  await expect(page.getByText(/1\/2 OD(?! mm)/i)).toBeVisible();
  await expect(page.getByText(/NPS 2/)).toBeVisible();
  await expect(page.getByText(/classe 150/i)).toBeVisible();
  await expect(page.getByText(/rosca/i)).toHaveCount(0);
});

test("generic configurators expose engineering dimensions instead of SKU suffixes", async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 1000 });

  await page.goto("/fittings/s62");
  const od = page.getByLabel("Medida OD");
  await expect(od).toHaveValue("s62-i-1");
  await od.selectOption({ label: "1 1/2" });
  await expect(page.getByText("S62 1 1/2 OD", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "BSP", exact: true })).toHaveCount(0);

  await page.getByRole("button", { name: "Dimensões", exact: true }).click();
  const imperialRow = page.getByRole("row").filter({ hasText: "S62-1 1/2" });
  await expect(imperialRow).toContainText("1 1/2");
  await expect(page.getByText("S62-24", { exact: true })).toHaveCount(0);
  await expect(imperialRow).not.toContainText("38.10");
  await page.getByRole("button", { name: "Milímetro", exact: true }).click();
  await expect(page.getByRole("row").filter({ hasText: "S62-25mm" })).toContainText("25");

  await page.goto("/fittings/s66");
  await expect(page.getByRole("button", { name: "Polegada", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Milímetro", exact: true })).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByRole("button", { name: "NPT", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "BSP", exact: true })).toBeVisible();
  await expect(page.getByLabel("Tubo OD")).toBeVisible();
  await expect(page.getByLabel("Rosca")).toBeVisible();
  await expect(page.getByLabel("Material")).toHaveValue("ss316l");
  await expect(page.getByLabel("Tubo OD").locator("option").first()).toHaveText("1/8");
  await page.getByRole("button", { name: "Milímetro", exact: true }).click();
  await expect(page.getByLabel("Tubo OD").locator("option").first()).toHaveText("3");
  await page.getByRole("button", { name: "Dimensões", exact: true }).click();
  await expect(page.getByRole("row").filter({ hasText: "S66-3mm-2" })).toContainText("3");
  await page.getByRole("button", { name: "Polegada", exact: true }).click();
  await expect(page.getByRole("row").filter({ hasText: "S66-1/8x1/8" })).toContainText("1/8");

  await page.goto("/fittings/s68w");
  await expect(page.getByLabel("Tubo OD")).toHaveValue("1/8");
  await expect(page.getByLabel("Ponta de solda")).toHaveValue("1/8");
  await expect(page.getByLabel("Ponta de solda").locator("option")).toHaveText([
    "1/8", "1/4", "3/8", "1/2", "3/4", "1",
  ]);
  await page.getByLabel("Tubo OD").selectOption("1/4");
  await page.getByLabel("Ponta de solda").selectOption("1/4");
  await expect(page.getByText("S68W 1/4 OD X 1/4 WELD", { exact: true })).toBeVisible();
  await page.getByLabel("Ponta de solda").selectOption("1");
  await expect(page.getByLabel("Tubo OD")).toHaveValue("1");
  await expect(page.getByText("S68W 1 OD X 1 WELD", { exact: true })).toBeVisible();

  await page.goto("/fittings/s64r");
  await expect(page.getByLabel("Tubo OD")).toHaveValue("1/4");
  await expect(page.getByLabel("Lado da redução")).toHaveValue("1/8");
  await expect(page.getByLabel("Lado da redução").locator("option")).toHaveText([
    "1/8", "1/4", "3/8", "1/2", "3/4",
  ]);
  await page.getByLabel("Tubo OD").selectOption("3/4");
  await page.getByLabel("Lado da redução").selectOption("1/2");
  await expect(page.getByText("S64R 3/4 OD X 1/2 OD", { exact: true })).toBeVisible();

  await page.goto("/fittings/f300");
  await expect(page.getByText("ANSI · Polegada", { exact: true })).toBeVisible();
  await expect(page.getByLabel("Tubo OD")).toHaveValue("1/4");
  await expect(page.getByLabel("Tubo OD").locator("option")).toHaveText(["1/4", "3/8", "1/2", "3/4", "1", "1 1/2", "2"]);
  await expect(page.getByLabel("Flange NPS")).toHaveValue("1/2");
  await expect(page.getByLabel("Flange NPS").locator("option")).toHaveText(["1/2", "3/4", "1", "2"]);
  await expect(page.getByLabel("Classe").locator("option")).toHaveText(["150", "300"]);
  await page.getByLabel("Tubo OD").selectOption("1/2");
  await page.getByLabel("Classe").selectOption("300");
  await expect(page.getByText("F300 · F 300 1/2", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Dimensões", exact: true }).click();
  await expect(page.getByText("ANSI · Polegada", { exact: true })).toBeVisible();
  const halfInchClass300 = page.getByRole("row").filter({ hasText: "F 300 1/2" });
  for (const value of ["1.89", "3.75", "0.50", "2.63"]) await expect(halfInchClass300).toContainText(value);
  const threeQuarterClass300 = page.getByRole("row").filter({ hasText: "F 300 3/4" });
  for (const value of ["2.36", "4.61", "0.75", "3.25"]) await expect(threeQuarterClass300).toContainText(value);
  await expect(page.getByRole("note")).toContainText("ASME B16.5");
  await expect(page.getByRole("note")).toContainText(/ranhura espiral/i);
  await expect(page.getByRole("note")).toContainText("ASTM A182 F-316");
  await expect(page.getByRole("note")).toContainText("Certificado de Qualidade 3.1");
  await expect(page.getByRole("button", { name: "Milímetro", exact: true })).toHaveCount(0);
});

test("double ferrule content is shared across product pages", async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 1000 });
  await page.goto("/fittings/s65");
  await page.getByRole("button", { name: "Dupla anilha", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Vantagens da dupla anilha" })).toBeVisible();
  await expect(page.getByText("Anilha frontal", { exact: true })).toBeVisible();
  const video = page.locator('video[src="/assets/fittings/dupla_anilha_loop.mp4"]');
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("loop", "");
  await expect(video).not.toHaveAttribute("controls");
});

test("S68 technical panels and home route", async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 1000 });
  await page.goto("/#home");
  await page.getByRole("link", { name: /Conexões Dupla Anilha/ }).click();
  await expect(page).toHaveURL(/\/fittings$/);

  await page.goto("/fittings/s68");
  for (const [tab, image] of [
    ["Dimensões", "dimensions"],
    ["Dupla anilha", "ferrule"],
    ["Pressão", "pressure"],
  ] as const) {
    await page.getByRole("button", { name: tab, exact: true }).click();
    await page.waitForTimeout(350);
    if (tab === "Dupla anilha") {
      const video = page.locator('video[src="/assets/fittings/dupla_anilha_loop.mp4"]');
      await expect(video).toBeVisible();
      await expect(video).toHaveAttribute("loop", "");
      await expect(video).not.toHaveAttribute("controls");
    }
    await page.screenshot({ path: `.codex/qa-catalog/wide-s68-${image}.png` });
  }
});

test("splitter keyboard and quote persistence", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/fittings/s68");
  const slider = page.getByRole("slider");
  await slider.focus();
  const before = Number(await slider.getAttribute("aria-valuenow"));
  await slider.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuenow", String(before + 2));

  const material = page.getByLabel("Material");
  await expect(material).toHaveValue("ss316l");
  await page.getByRole("button", { name: /Add to quote|Adicionar à cotação/ }).click();
  await page.getByRole("button", { name: /Added to list|Adicionado à lista/ }).click();
  await material.selectOption("copper");
  await page.getByRole("button", { name: /Added to list|Adicionado à lista/ }).click();
  await page.goto("/quote");
  await expect(page.getByText(/S68 1\/8 OD X 1\/8 NPT/)).toHaveCount(2);
  await expect(page.getByText(/Inox 316L/)).toBeVisible();
  await expect(page.getByText(/Cobre/)).toBeVisible();
  await expect(page.getByLabel(/Quantidade|Quantity/).first()).toHaveValue("2");
  await expect(page.getByLabel(/Quantidade|Quantity/).nth(1)).toHaveValue("1");
  await page.reload();
  await expect(page.getByText(/S68 1\/8 OD X 1\/8 NPT/)).toHaveCount(2);
  await expect(page.getByText(/Inox 316L/)).toBeVisible();
  await expect(page.getByText(/Cobre/)).toBeVisible();
});

test("wheel navigation and invalid API payload validation", async ({ page, request }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/fittings");
  await page.getByRole("heading", { name: "Retas", exact: true }).hover();
  await page.mouse.wheel(0, 500);
  await expect(page.getByRole("heading", { name: "Cotovelos", exact: true })).toBeVisible();

  await page.goto("/fittings/s68");
  await page.getByRole("heading", { name: "S68", exact: true }).hover();
  await page.mouse.wheel(0, 500);
  await expect(page.getByRole("heading", { name: "Cotas preservadas do catálogo" })).toBeVisible();

  const response = await request.post("/api/quotes", { data: { invalid: true } });
  expect(response.status()).toBe(400);
});

test("quote sends directly, confirms the copy and preserves the fallback", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.addInitScript(() => {
    try {
      window.localStorage.setItem(
        "skidpower-quote-items",
        JSON.stringify([
          {
            productCode: "S68",
            variantId: "s68-i-1",
            threadStandard: "NPT",
            material: "ss316l",
            quantity: 1,
            lineId: "s68-i-1:NPT:ss316l",
          },
        ]),
      );
    } catch {
      // The script runs again with the application origin before hydration.
    }
  });

  let sentPayload: {
    draft?: { email?: string; ccEmail?: string };
    items?: unknown[];
  } = {};
  await page.route("**/api/quotes", async (route) => {
    sentPayload = route.request().postDataJSON();
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        reference: "SP-RFQ-20260728-QA12345",
        copiedTo: ["isac@example.com", "lider@example.com"],
      }),
    });
  });

  await page.goto("/quote");
  await page.waitForTimeout(500);
  await page
    .locator("label")
    .filter({ hasText: "Nome" })
    .locator("input")
    .fill("Isac Teste");
  await page
    .locator("label")
    .filter({ hasText: "Empresa" })
    .locator("input")
    .fill("Skid Power QA");
  await page.locator('input[type="email"]').first().fill("lider@example.com");
  await page.locator('input[type="email"]').nth(1).fill("isac@example.com");
  await page.locator('input[type="tel"]').fill("1145222237");
  await page.locator("select").first().selectOption("SP");
  await page.locator('input[type="date"]').fill("2026-08-15");
  await page
    .getByRole("button", { name: "Enviar solicitação", exact: true })
    .click();

  await expect(page.getByText("SP-RFQ-20260728-QA12345")).toBeVisible();
  await expect(page.getByText(/Uma cópia foi enviada para/)).toContainText(
    "isac@example.com",
  );
  expect(sentPayload.draft?.email).toBe("isac@example.com");
  expect(sentPayload.draft?.ccEmail).toBe("lider@example.com");
  expect(sentPayload.items).toHaveLength(1);

  await page.unroute("**/api/quotes");
  await page.route("**/api/quotes", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ ok: false, error: "email_not_configured" }),
    }),
  );
  await page
    .locator('input[type="email"]')
    .nth(1)
    .fill("isac-fallback@example.com");
  await page
    .getByRole("button", { name: "Enviar solicitação", exact: true })
    .click();

  await expect(
    page.getByRole("button", { name: "Abrir no meu e-mail", exact: true }),
  ).toBeVisible();
  await expect(page.locator('input[type="email"]').nth(1)).toHaveValue(
    "isac-fallback@example.com",
  );
});

test("browser language selects PT, EN or ES and manual choice persists", async ({
  browser,
}) => {
  for (const [browserLocale, htmlLang] of [
    ["pt-BR", "pt-BR"],
    ["en-US", "en"],
    ["es-ES", "es"],
  ] as const) {
    const context = await browser.newContext({ locale: browserLocale });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", htmlLang);
    await context.close();
  }

  const context = await browser.newContext({ locale: "en-US" });
  const page = await context.newPage();
  await page.goto("/");
  await page.getByRole("button", { name: "PT", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await context.close();
});
