---
title: Prisma workflow
sidebar:
  order: 1
---

These page guides introduce Prisma's features, from framing a decision to
reviewing its model and assessing decision quality. Use the sequence below as a
guide, choosing tools that fit your case and revisiting earlier steps as your
understanding develops or new insights emerge. The process is iterative, not 
strictly linear. Decision quality should be assessed throughout the process, 
not just at the end.

:::caution
**Prisma has no undo function.** Think carefully before changing project data:
saved changes may be difficult or impossible to reverse. Take extra care when
testing; use a separate test project when available, and verify what you are
changing before saving.
:::

## Before you start

Use the sign-in method configured for your Prisma deployment and confirm that
you have access to the intended project. 


:::caution
In the [demo version](https://prisma-demo.equinor.com/login.html), use a unique,
non-personal user identifier and only non-confidential data. The demo does not
check whether an identifier is already in use. Reusing someone else's identifier
gives you access to projects associated with it, according to its permissions.
:::

Management controls depend on project
roles, so the facilitator's screenshots may show more buttons than a member sees.

Expand the sidebar to read the workflow labels while learning the application.
Changing light/dark mode affects presentation, not project inputs or results.

## Home page

[Home page](./pages/home_page.md): create or import a project, find existing
   projects, and manage favorites.

## Frame the decision

- [Project information](./pages/project_information.md): state the opportunity, review the team, and manage settings.
- [Stakeholder matrix](./pages/stakeholder_matrix.md): identify stakeholders and discuss their influence and how they are affected.
- [Objectives](./pages/objectives.md): define, classify, and refine what the decision should achieve.
- [Issues](./pages/issues.md): capture and classify issues and define the model boundary.
- [Strategies](./pages/strategies.md): combine decision options into courses of action
   and compare the combinations.
- [Whiteboard](./pages/whiteboard.md): draft ideas, including the collaborative exploration and organization of issues.

## Structure and explore the model

- [Influence diagram](./pages/influence_diagram.md): inspect the model structure,
   probability inputs, and calculated results. It includes what-if scenarios.
- Trees
   - [Decision tree](./pages/decision_tree.md): expand branches to explore sequences of decisions and uncertain outcomes.
   - [Compact tree](./pages/compact_tree.md): inspect an alternative, condensed tree view (time sequence of events).
   - [Solution tree](./pages/solution_tree.md): examine the solution representation.

The compact and solution trees are alternative views, not additional required
model-building steps.

## Assess and iterate

- [Assessments](./pages/assessments.md): use the six decision-quality elements
  and scoring guidance, then create evaluation rounds, submit scores, review
  responses, and track progress.

Return to framing or model development when an assessment identifies weaknesses
that could change the decision.

## Related documentation

- [Decision analysis](../methodology/technical_notes/decision_analysis.md)
- [Decision quality](../methodology/technical_notes/decision_quality.md)
- [Troubleshooting](../troubleshooting/index.md)
