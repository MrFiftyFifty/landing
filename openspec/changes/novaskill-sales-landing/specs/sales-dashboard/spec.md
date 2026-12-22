# Spec Delta

## Purpose

Показывает коммерческому директору NovaSkill компактный интерактивный отчёт: динамику потока, скорость обработки, воронку и управленческий вывод о собственной команде продаж.

## ADDED Requirements

### Requirement: Single-page report layout
The system SHALL show the NovaSkill sales report as one adaptive page with no more than 7 content blocks, so the decision can be read in 30–40 seconds.

#### Scenario: Desktop first view
- **WHEN** a user opens the page on a desktop viewport
- **THEN** the page shows the decision headline, key KPIs, and the main report blocks without requiring navigation to another page

#### Scenario: Mobile layout near 360 px
- **WHEN** a user opens the page at a viewport width of about 360 px
- **THEN** all content blocks, controls, and charts remain readable and usable without horizontal scrolling of the page

### Requirement: Period switch updates KPIs
The system SHALL provide a period switch for June, July, and August 2026 and MUST update key KPIs or the chart when the period changes.

#### Scenario: Switch to August
- **WHEN** the user selects August
- **THEN** the page shows 176 new warm contacts per day and 18 hot leads per day, and related KPI or chart values change from the previous period

#### Scenario: Switch to June
- **WHEN** the user selects June
- **THEN** the page shows 92 new warm contacts per day and 9 hot leads per day

#### Scenario: Switch to July
- **WHEN** the user selects July
- **THEN** the page shows 127 new warm contacts per day and 14 hot leads per day

### Requirement: Funnel switch
The system SHALL provide a funnel switch between warm contacts and hot leads and MUST update funnel values when the type changes.

#### Scenario: Warm funnel
- **WHEN** the user selects warm contacts
- **THEN** the funnel shows 64 started a dialogue, 18 placed an order or paid money, and 7 fully paid within 14 days, out of 100 warm contacts

#### Scenario: Hot funnel
- **WHEN** the user selects hot leads
- **THEN** the funnel shows 82 started a dialogue, 61 placed an order or paid money, and 43 fully paid within 14 days, out of 100 hot leads

### Requirement: Source metrics stay consistent
The system SHALL display the assignment metrics without contradicting the source figures. Rounding is allowed only when the rounded value still matches the source.

#### Scenario: Timing and coverage metrics
- **WHEN** the user views the flow timing and current team blocks
- **THEN** the page shows that 64% of contacts arrive from 18:30 to 22:30, the team works 7 days a week, launch peak load usually lasts 2 days, median first touch is 8 h 40 min, 6% get a reply in 15 minutes, 34% get a reply in 3 working hours, and automation answers first on 65% of inbound messages

#### Scenario: Current outsourcing team
- **WHEN** the user views the current team block
- **THEN** the page shows 12 contractor managers, 9.2 managers on shift on average, 96 call attempts and 118 messages per manager per day, 128 minutes of phone time including ringing, and 6.2 hours of recorded activity per manager per day

#### Scenario: Launch peaks
- **WHEN** the user views demand peaks
- **THEN** the page shows an average of 420 new contacts on live-launch days, a maximum peak of 690, and a peak of 86 hot leads in one day

### Requirement: Recommendation reveal
The system SHALL provide a working control labeled «Показать рекомендацию» that opens a modal, expands a block, or moves the user to the final decision.

#### Scenario: Open recommendation
- **WHEN** the user activates «Показать рекомендацию»
- **THEN** the page reveals the management conclusion: whether to move to an in-house team, why, and how to staff it

#### Scenario: Decorative controls are not accepted
- **WHEN** a visible button or switch is present on the page
- **THEN** activating it MUST change data, status, or navigation to the decision; a control that does nothing MUST NOT be present
