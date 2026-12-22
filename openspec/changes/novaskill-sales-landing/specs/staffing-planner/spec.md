# Spec Delta

## Purpose

Считает необходимый собственный штат продаж NovaSkill и даёт интерактивный сценарий нагрузки: пользователь меняет число менеджеров в смене и сразу видит дефицит, баланс или резерв.

## ADDED Requirements

### Requirement: Staffing figures from assignment assumptions
The system SHALL calculate staffing from the assignment assumptions: about 48 useful hours of work per day, about 7 useful hours per manager per shift, the department works 7 days a week, and an employee works 6 shifts per week.

#### Scenario: Calculated shift need
- **WHEN** the user views the staffing block
- **THEN** the page shows that the calculated need is 7 managers on shift, because 48 / 7 ≈ 6.86 and the next whole manager is required

#### Scenario: Base staff on 5/2
- **WHEN** the user views the staffing block
- **THEN** the page shows a base staff of 10 people for a 5/2 schedule, because 7 managers on duty every day for 7 days need 49 shifts per week and 49 / 5 = 9.8, rounded up to 10

#### Scenario: Staff with reserve
- **WHEN** the user views the staffing block
- **THEN** the page shows a staff of 12 people with reserve for vacation, sick leave, and peaks, matching a roster that can keep 7 people on duty and absorb launch load without relying on the current outsourcing SLA

### Requirement: Managers-on-shift scenario
The system SHALL provide a slider or buttons for «менеджеров в смене». Changing the value MUST recalculate load per person and the status: дефицит, баланс, or резерв.

#### Scenario: Default current shift
- **WHEN** the page loads
- **THEN** the scenario starts from 9 managers on shift, close to the current average of 9.2, and shows the corresponding load and status

#### Scenario: Deficit status
- **WHEN** the user sets managers on shift to 6
- **THEN** available useful hours are 42, which is below 48, load per person is 8.0 hours, and the status is дефицит

#### Scenario: Balance status
- **WHEN** the user sets managers on shift to 7
- **THEN** available useful hours are 49, which covers 48, load per person is about 6.9 hours, and the status is баланс

#### Scenario: Reserve status
- **WHEN** the user sets managers on shift to 9
- **THEN** available useful hours are 63, load per person is about 5.3 hours, and the status is резерв

#### Scenario: Recalculation is immediate
- **WHEN** the user changes the managers-on-shift value
- **THEN** load per person and status update on the same page without a reload
