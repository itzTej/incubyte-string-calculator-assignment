# String Calculator – TDD Implementation (Incubyte Assignment)

This project is a **Test-Driven Development (TDD)** implementation of the [String Calculator Kata](https://blog.incubyte.co/blog/tdd-assessment/), built in **TypeScript** with **Jest**.  
It demonstrates building software incrementally by writing tests first and then implementing the minimal code to make them pass.

---

## 🧪 Test-Driven Development Approach

The project follows the **Red → Green → Refactor** cycle:

1. **Red** – Write a failing test for a new requirement.
2. **Green** – Write the minimal code to make the test pass.
3. **Refactor** – Improve the code while keeping tests green.

Example:

- Add test → `"should return 0 for an empty string"`.
- Implement code to handle the case.
- Run tests → Pass.
- Move to the next requirement.

---

## 📂 Project Structure

```
incubyte-string-calculator-assignment/
├── src/
│ ├── stringCalculator.ts # StringCalculator implementation
│ └── index.ts # Example executions
├── tests/
│ └── stringCalculator.test.ts # Jest test suite
├── .gitignore
└── jest.config.js
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

---

## ⚙️ Features Implemented via TDD

- Return `0` for an empty string.
- Return the number itself for a single number string.
- Sum comma-separated numbers.
- Support new line (`\n`) as a delimiter.
- Support custom single-character delimiters.
- Support custom delimiters of any length (`//[***]\n1***2***3`).
- Support multiple delimiters (`//[*][#]\n1*2#3`).
- Support multiple delimiters of any length (`//[**][##][__]\n1**2##3__4`).
- Throw an error for negative numbers, listing all negative values.
- Ignore numbers greater than `1000`.
- Track the number of times `add()` is called via `getCalledCount()`.

---

## 🚀 Getting Started

### 1️ Install dependencies

```
npm install
```

### 2 Run tests

```
npm run test
```

### 3 Run example executions

```
npm run start
```

### 4 Compile the ts file to js

```
npm run build
```

## 📜 Exapmle Usage

```
import { StringCalculator } from "./stringCalculator";

const calc = new StringCalculator();

console.log(calc.add(""));              // 0
console.log(calc.add("1"));              // 1
console.log(calc.add("1,2,3"));          // 6
console.log(calc.add("//[***]\n1***2")); // 3
console.log(calc.getCalledCount());      // 4
```

## 🛠️ Technologies Used

- #### TypeScript

- #### Jest

- #### ts-jest

- #### ts-node

## ✅ Adding New Features (TDD Workflow)

1. Write a failing test for the new feature.

2. Run tests to confirm the failure.

3. Write minimal implementation to pass the test.

4. Refactor if needed.

5. Repeat for the next feature.
