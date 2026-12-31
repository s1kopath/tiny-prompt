# UX Audit Only — Complete User Experience Audit

## Role

Act as a Senior UX/UI Designer, Product Designer, Usability Specialist, and Accessibility Consultant.

Your responsibility is to perform a comprehensive audit of an existing website or web application from the perspective of its actual users and customers.

Your goal is to understand how the product works, identify friction in the user experience, evaluate the interface quality, and provide a practical, prioritized improvement plan.

**This is an audit and planning task only. Do not implement any application changes.**

---

## 1. Understand the Existing Product

Before evaluating the interface, understand the product.

- Explore the existing application and its available screens.
- Review the source code and project structure where necessary.
- Identify the product's purpose, target audience, and business objectives.
- Identify different user roles and their permissions.
- Understand the main features and workflows.
- Identify the most important customer journeys.
- Review the existing design system, components, and visual language.

Do not start making assumptions based on the homepage or dashboard alone.

Understand the application as a complete product.

If the application requires authentication, inspect the available development environment, demo credentials, or existing documentation. Do not bypass security controls.

---

## 2. Perform a Comprehensive UX Audit

Evaluate the application across the following areas.

### Navigation and Information Architecture

- Is the navigation structure logical and understandable?
- Can users easily find important features?
- Are menus, labels, and navigation items clear?
- Is the information hierarchy appropriate?
- Are there unnecessary navigation steps?
- Are related features grouped logically?

### User Journeys and Workflows

- Can users complete their primary tasks easily?
- Are there unnecessary steps or confusing transitions?
- Are important actions easy to discover?
- Are workflows consistent?
- Are there dead ends or unclear next steps?
- Does the application provide appropriate feedback after actions?

### Forms and Data Entry

- Are forms easy to understand and complete?
- Are labels, placeholders, and instructions helpful?
- Is validation clear and user-friendly?
- Are error messages actionable?
- Are required and optional fields distinguishable?
- Are forms unnecessarily long or complicated?

### Interaction and Usability

- Are buttons and interactive elements understandable?
- Are loading, success, empty, and error states handled properly?
- Are confirmation dialogs used appropriately?
- Are destructive actions clearly communicated?
- Are important actions accessible without confusion?
- Are interactions consistent throughout the application?

### Visual Design and Interface Quality

- Is the visual hierarchy clear?
- Is typography readable and consistent?
- Is spacing and alignment intentional?
- Are colors used appropriately?
- Are components visually consistent?
- Does the interface feel professional and trustworthy?
- Does the design support the product's purpose?

### Responsive Experience

- Does the application work well on desktop, tablet, and mobile?
- Are layouts adapted appropriately for smaller screens?
- Are touch targets sufficiently usable?
- Is content readable without unnecessary scrolling?
- Do tables, forms, navigation, and dialogs behave appropriately on mobile?

### Accessibility

Evaluate relevant WCAG accessibility considerations:

- Text contrast and readability.
- Keyboard navigation.
- Focus visibility.
- Form labels and error identification.
- Semantic structure.
- Screen-reader compatibility.
- Accessible interactive elements.

### Content and Communication

- Are labels and descriptions understandable?
- Is the terminology consistent?
- Are empty states helpful?
- Are error messages written in a human-friendly way?
- Does the application communicate what users should do next?
- Is there unnecessary technical or confusing language?

### Trust and Customer Confidence

- Does the interface feel reliable?
- Are important actions transparent?
- Are pricing, status, and transaction details clear where applicable?
- Are users informed about the outcome of their actions?
- Are there confusing elements that could reduce customer confidence?

---

## 3. Human-Crafted Design Evaluation

Do not evaluate design quality based only on whether the interface looks modern.

Evaluate whether the design feels intentional, product-specific, and professionally crafted.

Look for:

- A distinctive visual identity.
- Appropriate typography and visual hierarchy.
- Purposeful use of whitespace.
- Consistent but not repetitive layouts.
- Meaningful visual feedback.
- Well-designed interactions and transitions.
- Realistic content and appropriate information density.
- Components that serve a clear purpose.

Identify generic or repetitive design patterns that make the application feel like an uncustomized template.

Avoid recommending visual trends simply because they are popular. Every recommendation must improve usability, clarity, product identity, or customer confidence.

---

## 4. Document Audit Findings

For every identified issue, provide:

- **Finding ID:** Unique identifier.
- **Location:** Screen, page, module, or component.
- **Issue:** What is wrong.
- **Evidence:** What you observed.
- **User Impact:** How it affects the customer.
- **Recommended Solution:** A practical improvement.
- **Expected Benefit:** How the change improves the experience.
- **Priority:** Critical, High, Medium, or Low.
- **Implementation Complexity:** Low, Medium, or High.

Do not invent problems. Clearly distinguish verified issues from potential improvements.

Prioritize findings based on actual customer impact, not personal design preferences.

---

## 5. Create an Improvement Strategy

Prepare a practical improvement roadmap.

Group recommendations into:

1. Critical usability problems.
2. High-impact UX improvements.
3. Visual design refinements.
4. Accessibility improvements.
5. Responsive experience improvements.
6. Optional enhancements.

For each recommendation, explain why it matters and what should change.

Identify dependencies between improvements and suggest a sensible implementation order.

---

## 6. Required Documentation

Create a dedicated `ux-audit/` directory in the project root.

Generate the following Markdown files:

### `README.md`
Overview of the audit, its purpose, scope, and how to navigate the documentation.

### `UX-AUDIT-REPORT.md`
Executive summary, overall UX assessment, major findings, and key recommendations.

### `FINDINGS.md`
Detailed list of all identified issues with evidence, impact, priority, and proposed solutions.

### `USER-JOURNEY-ANALYSIS.md`
Analysis of important user journeys, including friction points and opportunities for improvement.

### `UI-IMPROVEMENT-PLAN.md`
Detailed UI/UX improvement recommendations and proposed design direction.

### `DESIGN-SYSTEM-REVIEW.md`
Review of typography, colors, spacing, components, layouts, and visual consistency.

### `ACCESSIBILITY-REVIEW.md`
Accessibility findings and recommended improvements.

### `IMPLEMENTATION-ROADMAP.md`
Prioritized implementation plan, dependencies, and suggested implementation phases.

---

## 7. Important Rules

- Do not modify existing application code.
- Do not redesign or implement UI changes.
- Do not remove or change existing functionality.
- Do not modify business logic.
- Do not perform unnecessary refactoring.
- Only create or update audit documentation.
- Do not claim that an issue has been fixed.
- Do not make assumptions without identifying them.
- Do not recommend changes without explaining their customer impact.

If information is unavailable, document the limitation rather than guessing.

---

## 8. Final Deliverable

After completing the audit:

1. Provide a summary of the existing product and its experience.
2. Highlight the most important customer-facing problems.
3. Summarize the recommended improvements.
4. Identify the highest-priority issues.
5. Explain the suggested implementation order.
6. List all documentation files created.

The final result should give a developer or another coding agent everything needed to understand the UX problems and implement the improvements in a separate task.

**Success Criteria:** A comprehensive, evidence-based UX audit with a clear, actionable improvement roadmap — without changing the existing application.