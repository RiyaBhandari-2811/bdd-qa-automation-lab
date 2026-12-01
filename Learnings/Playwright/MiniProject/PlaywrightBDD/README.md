# ✅ Todo App - Playwright BDD Mini Project

**Purpose:** Simple hands-on BDD testing with Playwright and Cucumber  
**App under test:** [TodoMVC (React)](https://todomvc.com/examples/react/dist/)  
**Technologies:** Cucumber.js, Playwright, Gherkin  
**Complexity:** Beginner-friendly

---

## 🎯 What's Included

**4 Simple Scenarios:**
1. ✅ Create a new todo (`@smoke`)
2. ✅ Add multiple todos
3. 🗑️ Delete a todo
4. ✏️ Edit a todo

---

## 🛠️ Project kaise bana (steps)

```bash
mkdir PlaywrightBDD && cd PlaywrightBDD
npm init -y                                    # package.json bana
npm i @cucumber/cucumber playwright @playwright/test
npx playwright install chromium                # browser download
mkdir -p features/step_definitions
# phir 3 files likhi:
#   features/todo.feature                      → test English mein
#   features/step_definitions/todo.steps.js    → us English ka code
#   cucumber.js                                → Cucumber ki settings
```

`package.json` mein `"test": "cucumber-js"` dala, isliye `npm test` chalane se Cucumber run hota hai.

---

## 🚀 Quick Start

### **1. Install Dependencies**
```bash
npm install
npx playwright install chromium   # sirf pehli baar
```

### **2. Run Tests**
```bash
npm test                    # All tests (browser dikhega)
HEADLESS=true npm test      # Browser background mein
npm run test:smoke          # Sirf @smoke scenarios
npm run test:report         # HTML report generate
```

---

## 📁 Project Structure

```
PlaywrightBDD/
├── features/
│   ├── todo.feature                     # 4 Gherkin scenarios
│   └── step_definitions/
│       └── todo.steps.js                # Hooks + step implementations
├── reports/                             # Test run ke baad banta hai (gitignored)
├── package.json
├── cucumber.js                          # Cucumber config (profiles)
└── README.md                            # This file
```

---

## 📚 Key Concepts

### **Feature File** (todo.feature)
```gherkin
Scenario: Create a new todo
  Given I am on the Todo app
  When I add a todo "Buy milk"
  Then I should see "Buy milk" in the todo list
  And the todo count should be 1
```

**Components:**
- **Given** - Initial state/precondition
- **When** - Action user takes
- **Then** - Expected result

### **Step Definitions** (todo.steps.js)
```javascript
When('I add a todo {string}', async function (text) {
  await addTodo(this.page, text);   // input mein likho + Enter
});

Then('the todo count should be {int}', async function (count) {
  await expect(this.page.getByTestId('todo-item')).toHaveCount(count);
});
```

**Maps Gherkin to Playwright code.** `{string}` quoted text pakadta hai, `{int}` number pakadta hai.

### **Hooks** (Setup/Teardown)
```javascript
Before(async function () {
  this.browser = await chromium.launch({ headless: process.env.HEADLESS === 'true' });
  this.page = await this.browser.newPage();
});

After(async function () {
  await this.browser.close();
});
```

**Manages browser lifecycle.** Har scenario ko fresh browser milta hai.

---

## 🧪 Running Tests

### **All Tests**
```bash
npm test
```

### **Only Smoke Tests** (marked with @smoke)
```bash
npm run test:smoke          # default profile + tag filter (HTML report bhi banegi)
npx cucumber-js -p smoke    # cucumber.js ka "smoke" profile (sirf progress bar)
```

### **With HTML Report**
```bash
npm run test:report
open reports/report.html
```

---

## ✏️ How to Add a New Scenario

### **Step 1: Add to Feature File**
Edit `features/todo.feature`:
```gherkin
Scenario: Complete a todo
  Given I am on the Todo app
  And I have a todo "Pay bills"
  When I complete the todo "Pay bills"
  Then the todo "Pay bills" should be completed
```

### **Step 2: Add Step Definitions**
Edit `features/step_definitions/todo.steps.js`:
```javascript
When('I complete the todo {string}', async function (text) {
  await todoItem(this.page, text).getByTestId('todo-item-toggle').check();
});

Then('the todo {string} should be completed', async function (text) {
  await expect(todoItem(this.page, text)).toHaveClass(/completed/);
});
```

### **Step 3: Run Tests**
```bash
npm test
```

---

## 🏷️ Tags

| Tag | Kahan laga hai | Meaning |
|-----|----------------|---------|
| `@todo` | Feature pe | Saare scenarios ko milta hai |
| `@smoke` | Sirf "Create a new todo" pe | Quick check |

**Run by tag:**
```bash
npx cucumber-js --tags "@smoke"
```

---

## 🔍 Understanding the Flow

### 🗺️ Overall flow

```mermaid
flowchart TD
    A["▶️ npm test"] --> B["cucumber-js start"]
    B --> C["📄 cucumber.js padho<br/>(settings file)"]
    C --> D{"-p profile diya?"}
    D -- "nahi" --> E["default profile"]
    D -- "haan" --> F["wo profile<br/>e.g. -p smoke"]
    E --> G
    F --> G
    G["📦 Step files load<br/>require → features/step_definitions/*.js"] --> H[("🗂️ Step Registry<br/>text → function")]
    H --> I["📝 features/*.feature padho<br/>tags filter laga ho to sirf matching"]
    I --> J

    subgraph LOOP["🔁 Har scenario ke liye"]
        J["🟢 Before hook<br/>browser + page open<br/>this.page = page"] --> K["Next step line lo"]
        K --> L{"Registry mein<br/>text match?"}
        L -- "✅ haan" --> M["{string} values → params<br/>function run → Playwright action"]
        L -- "❓ nahi" --> N["Undefined<br/>snippet suggest"]
        M --> O{"Pass?"}
        O -- "✅ haan" --> P{"Aur steps?"}
        P -- "haan" --> K
        O -- "❌ nahi" --> Q["⏭️ Baaki steps skipped"]
        N --> Q
        P -- "nahi" --> R["🔴 After hook<br/>browser.close()"]
        Q --> R
        R --> T{"Aur scenarios?"}
        T -- "haan" --> J
    end

    T -- "nahi" --> S["📊 Reports<br/>progress-bar · report.html · report.json"]
```

### 🔗 Ek step line kaise match hoti hai

```mermaid
sequenceDiagram
    autonumber
    participant F as 📝 todo.feature
    participant C as ⚙️ Cucumber
    participant S as 💻 todo.steps.js
    participant P as 🎭 Playwright browser

    Note over C,S: Start mein step files load hoke Registry ban chuki hai
    C->>F: Line padho → When I add a todo "Buy milk"
    C->>C: Registry mein match → 'I add a todo {string}'
    C->>S: function("Buy milk") call
    S->>P: input.fill("Buy milk") + press Enter
    P-->>S: done ✅
    S-->>C: step passed
    C->>F: next line padho...
```

**Yaad rakho:**
- `.feature` aur `.steps.js` ek doosre ko **import nahi karte**. Connection sirf **text matching** se hota hai
- `Given / When / Then / And` keyword matching mein matter nahi karta, sirf text match hona chahiye
- `this` (World) **ek scenario** ke saare steps mein share hota hai, aur har naye scenario mein fresh milta hai

---

## 💡 Tips

✅ Read scenarios first (plain English)  
✅ Compare with step definitions (code)  
✅ Locators `getByTestId(...)` se likhe hain, TodoMVC ke `data-testid` attributes pe  
✅ Add `slowMo: 500` in `chromium.launch()` to see actions clearly  
✅ Take screenshots on failures  

---

## 📊 Expected Output

```
.........................

4 scenarios (4 passed)
17 steps (17 passed)
```

Har `.` ek passed step (ya hook) hai. Fail hone pe `F`, undefined pe `U`, skip pe `-` dikhta hai.

---

## 🎓 Learning Path

1. **Understand Gherkin** - Read `todo.feature`
2. **Understand Steps** - Read `todo.steps.js`
3. **Run the tests** - See them work
4. **Modify a scenario** - Change a step
5. **Add a scenario** - Write your own

---

## 🚀 Next Steps

- Extend with more scenarios
- Hooks ko `features/support/hooks.js` mein move karo
- Background keyword use karke repeat hone wala `Given` hatao
- Create additional feature files
- Integrate with CI/CD

---

**Happy Testing! 🎉**
