# 🎤 CURA Automation - Project Walkthrough Guide

This document is designed to help you explain the project structure, logic, and workflow to stakeholders or team members.

---

## 📂 1. Directory Structure (Folder by Folder)

### 🔵 `pages/` (The UI Blueprints)
"This folder contains our **Page Object Models (POM)**. We encapsulate all UI elements and actions here to ensure the code is modular and reusable."
- **`BasePage.js`**: "The foundation of our framework. All other page classes inherit from this to gain shared features like element highlighting and centralized logout logic."
- **`LoginPage.js`, `AppointmentPage.js`, etc.**: "These files contain locators and methods specific to each screen, such as logging in or booking an appointment."

### 🔵 `features/` (Business Requirements)
"We use **BDD (Behavior Driven Development)** here. The `.feature` files describe our test scenarios in plain English (Gherkin), making them readable for non-technical stakeholders."

### 🔵 `steps/` (The Logic Bridge)
"This folder acts as a bridge between our English feature files and the technical JavaScript code. Each step in a feature file is mapped to a function here."

### 🔵 `tests/` (The Execution Engine)
"This is where our core test scripts reside."
- **`e2e.spec.js`**: "Contains the primary End-to-End user journeys."
- **`ui_elements.spec.js`**: "Specifically verifies UI components like the Sidebar, Footer, and Header based on project screenshots."
- **`setup.js`**: "Handles global fixtures and initializes the Page Objects for every test."

### 🔵 `utils/` (Helpers & Data)
- **`logger.js`**: "A custom logging utility that provides a modern, emoji-driven UI in the terminal for real-time progress tracking."
- **`appointments.json`**: "Enables **Data-Driven Testing (DDT)** by storing multiple appointment datasets in an external JSON file."

---

## ⚙️ 2. Configuration (`playwright.config.js`)
"This is the 'brain' of the framework. It defines the browser speed (`slowMo`), execution mode (Headed vs Headless), reporting types (Allure, HTML), and multi-browser support (Chrome, Firefox, Safari)."

---

## 🚀 3. Automation Workflow (The Big Picture)
1. **Trigger**: The user runs a command like `npm test`.
2. **Initialization**: Playwright reads the configuration and starts a browser instance.
3. **Action**: The test scripts interact with the website using the methods defined in our Page Objects.
4. **Visibility**: Every element is **Highlighted** (Blue/Cyan) before an action occurs, making the automation easy to watch.
5. **Logging**: The terminal provides a structured, emoji-based live feed of every step.
6. **Final Output**: Once the run completes, an **Allure Dashboard** is generated, providing a premium visual report of the results.

---
**Developed for QA Excellence | Presentation Ready 🚀**
