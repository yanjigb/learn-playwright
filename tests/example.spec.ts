// import { test, expect } from '@playwright/test';

// test.describe("Home Page", () => {
//   test.beforeEach(async ({ page }) => {
//     await page.goto("http://localhost:3000");
//   })

//   test("should have correct metadata and elements", async ({ page }) => {
//     await expect(page).toHaveTitle("Cosden Solutions");

//     await expect(page.getByRole("heading", {
//       name: "Home Page"
//     })).toBeVisible();

//     await expect(page.getByRole("link", {
//       name: "Form"
//     })).toBeVisible();
//   })

//   test("Should redirect to form page on click", async ({ page }) => {
//     await page.getByRole("link", {
//       name: "Form"
//     }).click();

//     await expect(page).toHaveTitle("Form")
//   })
// })

// test.describe("Form Page", () => {
//   test.beforeEach(async ({ page }) => {
//     await page.goto("http://localhost:3000/form");
//   })

//   test("should have correct metadata and elements", async ({ page }) => {
//     await expect(page).toHaveTitle("Form");

//     await expect(page.getByRole("heading", {
//       name: "Form Page"
//     })).toBeVisible();

//     await expect(page.getByPlaceholder("Name")).toBeVisible();
//     await expect(page.getByRole("button", {
//       name: "Add"
//     })).toBeVisible();
//   })
// })