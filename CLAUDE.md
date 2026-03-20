# CLAUDE.md

## Project Overview
Job application tracker — helps track PAT (Personal Access Token) checks for job applications.

## Principles

### Code Quality
- Write simple, readable code. Prefer clarity over cleverness.
- Keep functions small and focused — one responsibility per function.
- Avoid premature abstractions. Three similar lines beat a premature helper.
- Delete dead code; don't comment it out.

### Safety
- Never commit secrets, tokens, or credentials. Use environment variables.
- Validate all user input at system boundaries. Trust internal code.
- Avoid `eval`, `Function()`, or dynamic code execution.

### Git
- Commit only when explicitly asked.
- Write commit messages that explain *why*, not just *what*.
- Never force-push to `main`.

### Dependencies
- Prefer built-in APIs over third-party packages when the task is simple.
- Pin dependency versions in `package.json`.

## ESLint

### Setup
```bash
npm install --save-dev eslint @eslint/js
```

### Config (`eslint.config.js`)
```js
import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    rules: {
      // Errors
      "no-console": "warn",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-undef": "error",
      "no-var": "error",

      // Style
      "prefer-const": "error",
      "eqeqeq": ["error", "always"],
      "curly": ["error", "all"],
      "no-implicit-coercion": "error",

      // Safety
      "no-eval": "error",
      "no-new-func": "error",
      "no-implied-eval": "error",
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
  },
];
```

### Scripts (`package.json`)
```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix"
  }
}
```

### `.eslintignore`
```
node_modules/
dist/
build/
coverage/
```

## Commands
- `npm run lint` — check for lint errors
- `npm run lint:fix` — auto-fix fixable issues
