# CURA Healthcare Service - Playwright E2E Framework

This is a premium, production-level Playwright test automation framework. It features **Visual Highlighting**, **Table Logging**, and **Advanced Allure Reporting**.

---

## 🚀 Quick Start (The Easy Way)

1. **Install All Dependencies**:
   ```bash
   npm install
   ```
2. **Run All Tests**:
   ```bash
   npm test
   ```

---

## 🧪 Common Commands

| Goal | Command | Details |
| :--- | :--- | :--- |
| **Run All Tests** | `npm test` | Runs everything (Standard + BDD) in all browsers. |
| **Live View (Headed)** | `npm run test:headed` | Opens Chrome with **Blue/Cyan Highlighting** (5s slow-mo). |
| **Premium Allure Report**| `npm run report:allure` | Opens a beautiful dashboard with charts and graphs. |
| **E2E Flows** | `npm run test:e2e` | Runs complex multi-page user journeys. |
| **Functional Tests** | `npm run test:functional` | Runs UI and functional verification tests. |
| **BDD Tests** | `npm run test:bdd` | Runs Gherkin feature files. |
| **Standard HTML Report** | `npm run test:report` | Opens the basic Playwright HTML report. |

---

## 🎨 Visual Highlighting & Speed
To make testing easy to follow, I have added:
- **Blue & Cyan Highlighting**: Every element is highlighted before interaction.
- **Slow Motion**: Set to 5 seconds per action (`slowMo: 5000`) so you can see every step clearly.

---

## 📁 Project Structure
- `features/`: Gherkin feature files.
- `steps/`: BDD step definitions.
- `tests/`: Spec files (e2e, functional, UI elements).
- `pages/`: Page Object Models with element highlighting.
- `utils/`: Test data, logger, and configurations.

---

## 📊 Reporting
We use **Allure Report** for a premium experience. It includes:
- Visual Trends & Graphs.
- Categorized test results.
- Step-by-step execution history.

---
Developed with ❤️ for high-quality QA Automation.
