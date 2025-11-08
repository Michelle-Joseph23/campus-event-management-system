# Testing Guide - Integration, Regression, and Mutation Testing

This document explains where to find and run all testing types, and where to take screenshots.

## 📍 Test File Locations

### 1. Integration Tests
**Location:** `src/__tests__/App.integration.test.jsx`

**What it tests:**
- Complete user flows (login → browse → register → check-in)
- Authentication flows (login, registration, session persistence)
- Event browsing and registration flows
- Role-based access flows
- Navigation flows
- Data persistence flows

**How to run:**
```bash
npm run test:integration
# OR
npm test -- App.integration.test.jsx
```

**Screenshot locations:**
- Terminal output showing test results
- Test file: `src/__tests__/App.integration.test.jsx`
- Run command in terminal: `npm run test:integration`

---

### 2. Regression Tests
**Location:** `src/__tests__/regression.test.jsx`

**What it tests:**
- Existing functionality continues to work after code changes
- Authentication regression (login, registration, validation)
- Event management regression (listing, registration, feedback, check-in)
- UI component regression (event cards, search)
- Data integrity regression
- Role-based access regression
- Edge cases regression

**How to run:**
```bash
npm run test:regression
# OR
npm test -- regression.test.jsx
```

**Screenshot locations:**
- Terminal output showing test results
- Test file: `src/__tests__/regression.test.jsx`
- Run command in terminal: `npm run test:regression`

---

### 3. Mutation Testing
**Location:** `stryker.conf.js` (configuration file)

**What it does:**
- Introduces small mutations (changes) to your code
- Runs tests to see if they catch the mutations
- Reports mutation score (how many mutations were killed by tests)
- Identifies gaps in test coverage

**How to run:**
```bash
npm run test:mutation
```

**Screenshot locations:**
1. **Terminal output** - Shows mutation testing progress and results
2. **HTML Report** - After running, open:
   ```
   .stryker-tmp/reports/mutation/html/index.html
   ```
   This shows:
   - Mutation score
   - Survived mutations (tests didn't catch)
   - Killed mutations (tests caught)
   - Detailed mutation report per file

**Configuration file:**
- `stryker.conf.js` (root directory)

---

## 📸 Where to Take Screenshots

### Integration Testing Screenshots:
1. **Terminal:** Run `npm run test:integration` and screenshot the output
2. **Test File:** Open `src/__tests__/App.integration.test.jsx` in your editor
3. **Test Results:** Screenshot the terminal showing passing/failing tests

### Regression Testing Screenshots:
1. **Terminal:** Run `npm run test:regression` and screenshot the output
2. **Test File:** Open `src/__tests__/regression.test.jsx` in your editor
3. **Test Results:** Screenshot the terminal showing all regression tests passing

### Mutation Testing Screenshots:
1. **Terminal:** Run `npm run test:mutation` and screenshot the output showing:
   - Mutation testing progress
   - Mutation score (e.g., "Mutation score: 75%")
   - Number of mutations tested
2. **HTML Report:** 
   - After running mutation tests, navigate to `.stryker-tmp/reports/mutation/html/index.html`
   - Open in browser and screenshot:
     - Main dashboard showing mutation score
     - File-by-file mutation results
     - Survived mutations list
3. **Configuration:** Screenshot `stryker.conf.js` file

---

## 🚀 Quick Start Commands

```bash
# Run all tests
npm test

# Run integration tests only
npm run test:integration

# Run regression tests only
npm run test:regression

# Run mutation tests
npm run test:mutation

# Run tests with coverage
npm run test:coverage

# Run tests with UI
npm run test:ui
```

---

## 📁 File Structure

```
campus-events-frontend-review1/
├── src/
│   ├── __tests__/
│   │   ├── App.integration.test.jsx    ← Integration tests
│   │   ├── regression.test.jsx         ← Regression tests
│   │   └── ... (other unit tests)
│   └── ...
├── stryker.conf.js                     ← Mutation testing config
├── package.json                        ← Test scripts
└── .stryker-tmp/                       ← Mutation test results (generated)
    └── reports/
        └── mutation/
            └── html/
                └── index.html          ← Mutation test HTML report
```

---

## 📊 Understanding Test Results

### Integration Tests:
- ✅ Green checkmarks = Tests passing
- ❌ Red X = Tests failing
- Shows which user flows are working correctly

### Regression Tests:
- ✅ All tests should pass = Existing functionality intact
- ❌ Any failure = Regression detected (something broke)

### Mutation Tests:
- **Mutation Score:** Percentage of mutations killed by tests
  - 80%+ = Excellent test coverage
  - 70-80% = Good test coverage
  - <70% = Needs improvement
- **Survived Mutations:** Code changes that tests didn't catch (gaps in coverage)
- **Killed Mutations:** Code changes that tests caught (good coverage)

---

## 🎯 Key Screenshots to Take

1. **Integration Test Terminal Output** - Shows all integration tests passing
2. **Regression Test Terminal Output** - Shows all regression tests passing
3. **Mutation Test Terminal Output** - Shows mutation score and progress
4. **Mutation Test HTML Report** - Dashboard view showing mutation score
5. **Test Files in Editor** - Show the test code structure
6. **Package.json Scripts** - Show the test commands available

---

## 📝 Notes

- All test files are in `src/__tests__/` directory
- Mutation testing configuration is in `stryker.conf.js` at root
- Mutation test reports are generated in `.stryker-tmp/` directory
- Run `npm install` first if you haven't installed dependencies yet

