# Automation Exercise Application Test Plan

## Application Overview

Comprehensive Playwright test plan for https://automationexercise.com. Assumes a fresh browser session and clean cart/account state. Uses name Rajeshwari Yadav and password TestPassword!123 for registration/login tests, with a unique generated email to avoid conflicts.

## Test Scenarios

### 1. Home and Navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify home page loads and primary navigation

**File:** `tests/home-navigation.spec.ts`

**Steps:**
  1.   onExercise YouTube page.

#### 1.2. Verify test cases page and scenario list

**File:** `tests/test-cases.spec.ts`

**Steps:**
  1. Open https://automationexercise.com/test_cases
    - expect: The Test Cases heading is visible.
    - expect: The page lists Test Case 1 through Test Case 26.
    - expect: A Feedback for Us section provides feedback guidance and email.
  2. Expand several test-case accordions
    - expect: The selected scenario expands to show detailed steps.
    - expect: Other accordions can be expanded or collapsed without page errors.

### 2. Registration and Authentication

**Seed:** `tests/seed.spec.ts`

#### 2.1. Register a new user successfully

**File:** `tests/register-user.spec.ts`

**Steps:**
  1. Open /login
    - expect: Login to your account, OR, and New User Signup! sections are visible.
  2. Enter a unique generated email and Name "Rajeshwari Yadav", then click Signup
    - expect: Account information and address information fields are displayed.
  3. Complete all mandatory account and address fields using Password "TestPassword!123"
    - expect: The account is created successfully.
    - expect: The ACCOUNT CREATED! confirmation is displayed.
    - expect: Continue is available.
  4. Continue and inspect the signed-in header
    - expect: Logout and Delete Account links are visible.
    - expect: The text "Logged in as Rajeshwari Yadav" is visible.

#### 2.2. Reject login with incorrect credentials

**File:** `tests/login-negative.spec.ts`

**Steps:**
  1. Open /login
    - expect: Login and Signup forms are visible.
  2. Enter a valid-format email and the wrong password
    - expect: An invalid-login error is displayed.
    - expect: The user remains logged out.

#### 2.3. Login successfully and log out

**File:** `tests/login-user.spec.ts`

**Steps:**
  1. Register a test user or use the user created in the registration scenario
    - expect: The account exists and is usable.
  2. Open /login, enter the registered email and Password "TestPassword!123", then click Login
    - expect: The user is logged in.
    - expect: "Logged in as Rajeshwari Yadav" is visible.
    - expect: The Logout and Delete Account links are available.
  3. Click Logout
    - expect: The login page is displayed.
    - expect: The signup/login header link is restored.

#### 2.4. Reject registration with an existing email

**File:** `tests/register-negative.spec.ts`

**Steps:**
  1. Open /login and enter Name "Rajeshwari Yadav" and an email already registered
    - expect: The Signup action is processed.
  2. Observe the response
    - expect: An "Email Address already exist!" error is shown.
    - expect: No duplicate account is created.

#### 2.5. Delete registered account

**File:** `tests/delete-account.spec.ts`

**Steps:**
  1. Log in with the registered test account
    - expect: The signed-in account header is visible.
  2. Click Delete Account
    - expect: The ACCOUNT DELETED! confirmation is displayed.
    - expect: A Continue button is available.
    - expect: The account is no longer logged in.

### 3. Products and Catalog

**Seed:** `tests/seed.spec.ts`

#### 3.1. Verify all products and product details

**File:** `tests/products.spec.ts`

**Steps:**
  1. Open /products
    - expect: All Products heading and product cards are visible.
    - expect: Search Product, category filters, brand filters, and View Product links are available.
  2. Open a product detail page
    - expect: Product name, category, price, availability, condition, and brand are shown.
    - expect: Quantity and Add to cart controls are displayed.
  3. Return to All Products
    - expect: The product catalog remains usable.

#### 3.2. Search for an existing product

**File:** `tests/product-search.spec.ts`

**Steps:**
  1. Open /products and enter "Top" in Search Product
    - expect: Matching product cards are displayed.
    - expect: No unrelated product is included if the search implementation is exact.
  2. Search for a nonexistent term
    - expect: No matching products are displayed.
    - expect: The page does not produce an application crash or server error.

#### 3.3. Filter products by category and brand

**File:** `tests/product-filters.spec.ts`

**Steps:**
  1. Expand Women, Men, or Kids and select a category
    - expect: Only products belonging to the selected category are displayed.
    - expect: The URL reflects the category route.
  2. Select a brand such as Polo or H&M
    - expect: Only products from the selected brand are displayed.
    - expect: The URL reflects the brand route.

#### 3.4. Add products to cart and change quantity

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Open a product detail page and set quantity to 4
    - expect: The quantity field accepts 4.
  2. Click Add to cart
    - expect: A confirmation modal appears.
    - expect: The cart shows the product with quantity 4.
  3. Add a second product and open the cart
    - expect: Both products appear with correct names, prices, quantities, and totals.
    - expect: The cart can remove products.

#### 3.5. Complete checkout as a logged-in user

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Add at least one product to the cart
    - expect: The cart contains the selected product.
  2. Proceed to checkout and place the order
    - expect: Address details and order review are displayed.
    - expect: The payment page is available.
  3. Enter valid payment fields and confirm the order
    - expect: An order confirmation is displayed.
    - expect: An invoice download link is available.
  4. Download the invoice
    - expect: A file is downloaded successfully.

#### 3.6. Register during checkout

**File:** `tests/checkout-register.spec.ts`

**Steps:**
  1. As a logged-out user, add a product and proceed to checkout
    - expect: The checkout page asks the user to register or login.
  2. Register the user with Name "Rajeshwari Yadav" and Password "TestPassword!123"
    - expect: The account is created.
    - expect: The user returns to checkout with address and order details available.

#### 3.7. Recommended and review features

**File:** `tests/recommended-review.spec.ts`

**Steps:**
  1. Open the home page and locate recommended items
    - expect: Recommended products are visible.
  2. Add a recommended item to the cart
    - expect: The item appears in the cart.
  3. Open a product detail page and submit a valid review
    - expect: A success message confirms the review was submitted.

### 4. Forms Subscriptions and UX

**Seed:** `tests/seed.spec.ts`

#### 4.1. Submit Contact Us form

**File:** `tests/contact-us.spec.ts`

**Steps:**
  1. Open /contact_us
    - expect: Contact Us, name, email, subject, message, and file upload controls are visible.
  2. Submit a completed form
    - expect: Success feedback is displayed.
    - expect: The form data is accepted.
  3. Submit with required fields empty or invalid email
    - expect: Browser validation or inline validation prevents submission.
    - expect: No success message is shown.

#### 4.2. Subscribe from home and cart pages

**File:** `tests/subscription.spec.ts`

**Steps:**
  1. Enter a valid email in the Subscription field on the home page
    - expect: The subscription success message is shown.
  2. Repeat the subscription flow in the cart page
    - expect: The subscription success message is shown consistently.
  3. Submit an invalid email
    - expect: Invalid input is prevented and no false success message is shown.

#### 4.3. Verify scrolling controls

**File:** `tests/scroll.spec.ts`

**Steps:**
  1. Scroll to the bottom of the home page
    - expect: A scroll-up control is visible if the site displays it.
  2. Activate the control
    - expect: The page scrolls to the top.
  3. Scroll down and back up using the browser or arrow control
    - expect: Both scrolling actions complete without layout or JavaScript errors.

#### 4.4. Verify cart and checkout negative cases

**File:** `tests/cart-negative.spec.ts`

**Steps:**
  1. Open /view_cart with an empty cart
    - expect: The empty-cart state is displayed or a clear cart return link is shown.
  2. Add a product and remove it
    - expect: The cart is updated to empty.
    - expect: A navigation link to continue shopping is available.
  3. Proceed to checkout without logging in
    - expect: Register/Login options are presented before account-dependent checkout.

#### 4.5. Verify API practice page

**File:** `tests/api.spec.ts`

**Steps:**
  1. Open /api_list
    - expect: API testing information and practice API actions are visible.
    - expect: No page-level application error is displayed.
  2. Exercise a valid read operation if available
    - expect: A successful response or expected result is shown.
