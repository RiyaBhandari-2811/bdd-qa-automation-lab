const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { expect } = require('@playwright/test');

const BASE_URL = 'https://todomvc.com/examples/react/dist/';

// Cucumber ka default step timeout 5 sec hai, page load ke liye 30 sec de rahe hain
setDefaultTimeout(30 * 1000);

// ==========================================
// 🔧 Setup & Teardown (har scenario ke liye)
// ==========================================

Before(async function () {
  // Browser dikhega. Background mein chalana ho to: HEADLESS=true npm test
  this.browser = await chromium.launch({ headless: process.env.HEADLESS === 'true' });
  this.page = await this.browser.newPage();
});

After(async function () {
  await this.browser.close();
});

// ==========================================
// 🧰 Helpers (locators ek jagah)
// ==========================================

// Header wala "What needs to be done?" input
const newTodoInput = (page) => page.locator('.header').getByTestId('text-input');

// Exact text wala todo <li>
const todoItem = (page, text) =>
  page.getByTestId('todo-item').filter({ has: page.getByText(text, { exact: true }) });

async function addTodo(page, text) {
  await newTodoInput(page).fill(text);
  await newTodoInput(page).press('Enter');
}

// ==========================================
// 📍 Given Steps
// ==========================================

Given('I am on the Todo app', async function () {
  await this.page.goto(BASE_URL);
  await expect(newTodoInput(this.page)).toBeVisible();
});

Given('I have a todo {string}', async function (text) {
  await addTodo(this.page, text);
});

// ==========================================
// 🎬 When Steps
// ==========================================

When('I add a todo {string}', async function (text) {
  await addTodo(this.page, text);
});

When('I delete the todo {string}', async function (text) {
  const item = todoItem(this.page, text);
  await item.hover(); // ❌ delete button sirf hover pe dikhta hai
  await item.getByTestId('todo-item-button').click();
});

When('I edit the todo {string} to {string}', async function (oldText, newText) {
  await todoItem(this.page, oldText).getByTestId('todo-item-label').dblclick();
  // Double-click ke baad list ke andar ek edit input aata hai
  const editInput = this.page.getByTestId('todo-list').getByTestId('text-input');
  await editInput.fill(newText);
  await editInput.press('Enter');
});

// ==========================================
// ✅ Then Steps
// ==========================================

Then('I should see {string} in the todo list', async function (text) {
  await expect(todoItem(this.page, text)).toBeVisible();
});

Then('the todo count should be {int}', async function (count) {
  await expect(this.page.getByTestId('todo-item')).toHaveCount(count);
});

Then('the todo list should not contain {string}', async function (text) {
  await expect(todoItem(this.page, text)).toHaveCount(0);
});
