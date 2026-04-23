# 🏗️ CURA Healthcare - Master Framework Documentation

This document provides a comprehensive technical reference for the entire automation ecosystem.

---

## 📂 1. Directory & File Reference

### 📑 Pages Directory (`pages/`)
Contains Page Object Models (POM) that encapsulate UI interactions.
1. **`BasePage.js`**: 
   - *Purpose*: Global parent class for shared actions.
   - *Key Functions*: `highlight()`, `logout()`.
2. **`LoginPage.js`**: 
   - *Purpose*: Handles authentication screens and validation.
   - *Key Functions*: `login(user, pass)`, `verifyOnLoginPage()`, `verifyErrorMessage()`.
3. **`AppointmentPage.js`**: 
   - *Purpose*: Manages the appointment booking form.
   - *Key Functions*: `bookAppointment(data)`, `verifyOnAppointmentPage()`.
4. **`SummaryPage.js`**: 
   - *Purpose*: Validates the confirmation screen after a successful booking.
   - *Key Functions*: `verifyConfirmation(data)`.
5. **`HistoryPage.js`**: 
   - *Purpose*: Manages the list of past appointments and verification.
   - *Key Functions*: `verifyAppointmentExists(facility, date)`, `verifyNoAppointments()`.

### 🥒 Features Directory (`features/`)
Contains business requirements in Gherkin format.
1. **`login.feature`**: Comprehensive tests for valid/invalid login, security, and data-driven scenarios.
2. **`appointment.feature`**: End-to-end booking journeys in a behavioral format.

### ⚙️ Configuration (`playwright.config.js`)
The core configuration for the test runner.
- **`slowMo: 8000`**: Delays actions by 8 seconds for visual observation.
- **`workers: 1`**: Runs tests serially (one-by-one) to prevent window overlap.
- **`projects`**: Defines separate execution environments for BDD and Standard tests.
- **`reporter`**: Generates high-quality reports using Allure and Standard HTML.

---

## 🧪 2. Test Suite Breakdown

### 📍 Standard Specs (`tests/`)
- **`e2e.spec.js`**: Primary "Happy Path" journey (Login -> Book -> Logout).
- **`e2e_complex.spec.js`**: Security checks, data persistence, and restricted access verification.
- **`data_driven.spec.js`**: Parameterized tests using `utils/appointments.json` for multi-city booking.
- **`ui_elements.spec.js`**: Unified visual verification of Sidebar, Footer, and Header.

---

## 🎨 3. Visual & Observability Features
- **Modern Terminal Logs**: Real-time progress updates using a sleek emoji-driven design (🚀, 📝, ⏰).
- **Element Highlighting**: Interactive elements are highlighted with a **Blue Border** and **Cyan Background** before every action.

---

## 📊 4. Reporting Systems
- **Allure Dashboard**: Interactive, graphical report for high-level stakeholders.
- **Playwright HTML**: Detailed technical report with embedded screenshots and video traces.

---
**Developed for Professional QA Standards | English Edition**
