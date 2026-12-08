---
title: "Issues"
sidebar:
  order: 6
---

Capture the decisions, uncertainties, and other issues raised by the team. Classify them and define the model boundary before structuring the influence diagram.

## Overview and navigation

### Open issues

Select **Issues** in the sidebar to review the project's issue list or board.

![Issues sidebar entry](<../figures/issues/button - Issues.png>)

### Identify and classify issues

Use the issues page to record decisions, uncertainties, and utilities and decide which belong in the influence diagram.

![Issues page](<../figures/issues/page - Issues.png>)

## Create an issue

Select **Create Issue** to open the form for adding an issue to the project.

![Create Issue button](<../figures/issues/button - Create Issue.png>)

### Describe a new issue

Enter the issue's details and select its classification in the creation form.

![Create Issue form](<../figures/issues/popup - Create Issue.png>)

### Review a new uncertainty

The filled form illustrates a transport-related issue classified as **Uncertainty**; review the details before submitting.

![Create Issue form with an uncertainty entered](<../figures/issues/popup - Create Issue filled.png>)

### Add an issue inline

Use the quick-create form above the list to enter a new issue without opening the full creation popup.

![Quick-create issue form](<../figures/issues/field - Quick-create issue.png>)

## Review classification and model inclusion

### Review an issue

An issue row shows its text and classification, with controls for editing and deletion.

![Issue row](<../figures/issues/card - Issue.png>)

### Change an issue's type

Select the issue type label to open its classification menu.

![Issue type button](<../figures/issues/button - Issue type.png>)

### Choose an issue type

Choose **Decision** for something the team can choose, **Uncertainty** for something that can happen but cannot be directly chosen, **Fact** for settled information, **Utility** for a value measure, or **Unassigned** while sorting. Classifying an issue does not by itself supply the options, outcomes, or numerical inputs needed to solve the model.

![Issue type menu](<../figures/issues/menu - Issue type.png>)

### Set an issue's boundary

In Prisma, the boundary is an issue-framing convention for recording the team's current view of an issue's relevance to the decision:

- **In**: the issue is judged relevant to the decision or to confidence in it.
- **On**: the team is uncertain whether the issue is relevant; leave it visible for further assessment rather than treating that uncertainty as resolved.
- **Out**: the issue is judged not relevant to the current decision and is outside the active model scope.

This use of *boundary* is associated with Chevron's practice; it is not a standard term used consistently across decision-analysis and decision-quality literature. It is related to **requisite decision modeling**: include the distinctions needed to identify and justify a preferred action, without adding detail that cannot practically improve the decision. Relevance is not always known at the start, which is why **on** is useful. It does not mean "half included": record what is uncertain and what evidence or analysis could resolve it. **Out** means outside this model's current scope, not proven irrelevant for every future question.

For example, when deciding whether to drill an appraisal well, the team might list a possible adjacent reservoir compartment. If whether it contains movable hydrocarbons could plausibly change the drill recommendation or confidence in it, model the issue as **in**. If the team does not yet know whether it matters, mark it **on**, note what evidence (such as seismic interpretation or pressure data) could help, and revisit it. If sensitivity analysis shows that plausible values cannot change the recommendation or confidence in a practically meaningful way, the team may place it **out** and stop refining it. Revisit the boundary if new evidence changes that assessment.

Use sensitivity analysis when uncertainty in a probability or value could reverse the recommendation. Add a variable, branch, probability refinement, or utility detail only when it could plausibly affect the recommendation or confidence; stop elaborating when more detail would not improve the decision in a practically meaningful way.

Boundary is applied to **issues** in Prisma, and it does not replace issue classification or the diagram's inclusion rules. For example, Focus decisions and Key uncertainties enter by their respective designations, while Utility issues with boundary **in** or **on** enter the influence diagram. Check the inclusion explanation below when an issue is absent from the diagram.

![Issue boundary menu](<../figures/issues/menu - Boundary.png>)

### Understand which issues enter the diagram

The information popup explains which issues enter the influence diagram: Focus decisions, Key uncertainties, and Utility issues with boundary **in** or **on**. The boundary records a scope judgment for an issue; **on** means relevance is still uncertain, not that the issue is excluded. If an issue is missing from the diagram, check these inclusion settings and its options or outcomes before creating a duplicate issue.

Because these issues can feed directly into the influence diagram, define each one precisely enough to pass the clarity test described in [Building a diagram](../../methodology/technical_notes/influence_diagram.md). Could someone identify what each state or value means without asking the team to interpret vague wording? State decisions as explicit choices, uncertainties as clearly defined outcomes, and utilities as values on an understood scale. Classification and boundary establish an issue's role and scope; they do not make an ambiguous issue precise.

![Explanation of issues used in the influence diagram](<../figures/issues/popup - About issues used in the influence diagram.png>)

## Edit issue details

Review the description, boundary, and type-specific details before saving. For a decision, add explicit options and choose **Focus** for the main choice, **Policy** for a choice already taken as given, or **Tactical** for a supporting choice. For an uncertainty, add explicit outcomes and review **Is Key**. A title alone does not provide the states required by the solver. The **Utility** field next to each option or outcome is a value contribution associated with that state, not its probability. For example, an option with a cost of 100 could have utility -100 if the model's values use the same monetary units. These state values contribute to calculated results in addition to values in Utility issue tables, so avoid counting the same effect twice. Leave a state utility at 0 when it has no separate value contribution; this does not mean an uncertainty outcome is impossible. Enter uncertainty probabilities separately in the uncertainty's **Probability Table** on the influence diagram.

![Edit Issue window](<../figures/issues/window - Edit Issue.png>)

## Explore the list and board

### Switch to the issue list

Select **List view** to display issues in tables with their descriptions and classifications.

![List view button](<../figures/issues/button - List view.png>)

### Switch to the issue board

Select **Board view** to display issues as cards grouped on a board.

![Board view button](<../figures/issues/button - Board view.png>)

### Review issues on the board

Use the board to explore issue cards and their grouping alongside the board focus and expansion controls.

![Issues board view](<../figures/issues/page - Issues board view.png>)

### Choose the board focus

Use **Board focus** to change how the issue board is organized.

![Board focus selector](<../figures/issues/field - Board focus.png>)

### Expand issue cards

Select **Expand All** on the issue board to reveal the cards' additional details.

![Expand All button on the issue board](<../figures/issues/button - Expand All.png>)

## Remove an issue

Check the issue named in the dialog before selecting **Delete**, or select **Cancel** to keep it.

![Delete Issue confirmation dialog](<../figures/issues/window - Delete Issue.png>)
