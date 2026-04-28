# Amazon Automation Testing

Automated browser tests for Amazon search and cart flow using Playwright

## Tech Stack

* Playwright
* JavaScript
* LambdaTest Grid


## Setup

### 1. Clone repo

```bash
git clone https://github.com/archanaprabhat/LamdaTest.git
cd LamdaTest
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add environment variables

Create a `.env` file in the root folder:

```bash
LT_USERNAME=your_username
LT_ACCESS_KEY=your_access_key
```

## Run Tests

### Local execution (single worker)

```bash
npx playwright test --workers=1
```

### Local execution (parallel)

```bash
npx playwright test --workers=2
```

### Headed mode (optional)

```bash
npx playwright test --headed
```

## LambdaTest Execution

```bash
npx playwright test --config=lambdatest.config.js
```

## What it does

* Searches a product on Amazon
* Extracts the product price
* Adds the first matching product to the cart

## Execution Summary

| Mode       | Type       | Notes                       |
| ---------- | ---------- | --------------------------- |
| Local      | Sequential | Use `--workers=1`           |
| Local      | Parallel   | Use `--workers=2`           |
| LambdaTest | Cloud Grid | Uses `lambdatest.config.js` |

## Why `amazon.in`

Amazon.com redirects to amazon.in based on geo-location (India). To avoid redirect-related instability, the tests use amazon.in while keeping the same search, price extraction, and add-to-cart flow.