import { test, expect } from '@playwright/test';

test("Login", { tag: "@auth" }, async ({ page }) => {
    await page.goto("http://localhost:3000")
    await page.getByRole("textbox", { name: "username" }).fill("admin")
    await page.getByRole("textbox", { name: "password" }).fill("admin")
    await page.getByRole("button", { name: "Submit" }).click()
})