# Contributing Guidelines

Thank you for considering contributing to this Playwright automation framework! Please follow these guidelines to ensure code quality and consistency.

## Getting Started

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/<your-username>/playwright-automation-framework.git`
3. **Install** dependencies: `npm install`
4. **Create** a feature branch: `git checkout -b feature/your-feature-name`

## Code Standards

### JavaScript Style
- Use meaningful variable and function names
- Write clean, readable code without unnecessary comments
- Follow the existing project structure
- Use async/await for all asynchronous operations

### Page Objects
- One class per page
- Locators at the top of the class
- Methods should be action-focused (e.g., `fillLoginForm()`, `clickSubmit()`)
- Add JSDoc comments for public methods
- Return values when needed for assertions

### Tests
- Use descriptive test names that explain what is being tested
- Organize tests using `test.describe()` blocks
- Use the Page Object Model (POM) pattern exclusively
- Extract test data into `testData.json`
- Never hardcode credentials—use environment variables

### Naming Conventions
- Files: PascalCase for classes (e.g., `LoginPage.js`)
- Methods: camelCase (e.g., `validLogin()`)
- Constants: UPPER_SNAKE_CASE (e.g., `BASE_URL`)
- Test names: lowercase with spaces (e.g., `'should place an order successfully'`)

## Testing Before Submission

```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run with debugging
npm run test:debug

# Generate HTML report
npm run report
```

## Pull Request Process

1. Ensure all tests pass: `npm test`
2. Update `README.md` if you've made documentation changes
3. Include a clear description of the changes
4. Reference any related issues (e.g., "Fixes #123")
5. Keep commits atomic and with clear messages

## Commit Message Format

```
<type>: <subject>

<body>
```

**Types:**
- `feat:` New feature
- `fix:` Bug fix
- `refactor:` Code restructuring without feature change
- `test:` Adding or updating tests
- `docs:` Documentation updates
- `chore:` Dependency updates, configuration changes

**Example:**
```
feat: add multi-select support for product filters

- Update DashboardPage with new filtering logic
- Add comprehensive test coverage
- Update README with usage examples
```

## Reporting Issues

When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Browser and OS information
- Relevant logs or screenshots

## Questions?

Feel free to open an issue for questions or discussions!

Thank you for contributing! 🎉
