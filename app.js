const DATA = {
  observation: "июнь–август 2026",
  periods: [
    { id: "june", label: "Июнь", warm: 92, hot: 9 },
    { id: "july", label: "Июль", warm: 127, hot: 14 },
    { id: "august", label: "Август", warm: 176, hot: 18 },
  ],
  peaks: {
    launchAvg: 420,
    launchMax: 690,
    hotPeak: 86,
    augustHotRatio: 9.8,
  },
  timing: {
    eveningShare: 64,
    eveningWindow: "18:30–22:30",
    workDays: 7,
    launchPeakDays: 2,
  },
  team: {
    headcount: 12,
    avgOnShift: 9.2,
    callsPerManager: 96,
    messagesPerManager: 118,
    phoneMinutes: 128,
    activityHours: 6.2,
  },
  sla: {
    medianFirstTouch: "8 ч 40 мин",
    reply15: 6,
    reply3h: 34,
    autoFirst: 65,
  },
  funnels: {
    warm: {
      id: "warm",
      label: "Тёплые контакты",
      base: 100,
      steps: [
        { label: "Начали диалог", value: 64 },
        { label: "Оформили заказ или внесли деньги", value: 18 },
        { label: "Полностью оплатили за 14 дней", value: 7 },
      ],
    },
    hot: {
      id: "hot",
      label: "Горячие заявки",
      base: 100,
      steps: [
        { label: "Начали диалог", value: 82 },
        { label: "Оформили заказ или внесли деньги", value: 61 },
        { label: "Полностью оплатили за 14 дней", value: 43 },
      ],
    },
  },
  staffing: {
    usefulHours: 48,
    hoursPerManager: 7,
    deptDays: 7,
    employeeShifts: 6,
    scheduleDays: 5,
    shiftNeed: 7,
    staff52: 10,
    staffReserve: 12,
    defaultManagers: 9,
    minManagers: 4,
    maxManagers: 12,
  },
  recommendation: {
    decision: "Переходить к собственной команде продаж.",
    why: "Поток вырос с 92 до 176 тёплых контактов в день, 64% обращений приходит с 18:30 до 22:30, а медиана первого касания сейчас 8 ч 40 мин. Горячая заявка оплачивается в 43 случаях из 100 против 7 из 100 тёплых, поэтому задержка особенно дорогая.",
    how: "Собрать свою команду: 7 менеджеров в смене, 10 человек на графике 5/2 и 12 с резервом на отпуска, болезни и двухдневные запуски. Смены должны закрывать вечернее окно, автоматика остаётся первым касанием, человек быстро подключается к горячим заявкам.",
  },
};

const state = {
  periodId: "august",
  funnelId: "warm",
  managersOnShift: DATA.staffing.defaultManagers,
};

function periodById(id) {
  return DATA.periods.find((period) => period.id === id);
}

function formatHours(value) {
  return value.toFixed(1).replace(".", ",");
}

function usefulHoursLabel(value) {
  const n = Math.abs(Math.round(value));
  const mod100 = n % 100;
  const mod10 = n % 10;
  let word = "часов";
  if (mod100 < 11 || mod100 > 14) {
    if (mod10 === 1) word = "час";
    else if (mod10 >= 2 && mod10 <= 4) word = "часа";
  }
  return `${n} полезных ${word}`;
}

function staffingStatus(managers) {
  const available = managers * DATA.staffing.hoursPerManager;
  if (available < DATA.staffing.usefulHours) return { key: "deficit", label: "Дефицит" };
  if (available < 56) return { key: "balance", label: "Баланс" };
  return { key: "reserve", label: "Резерв" };
}

function renderKicker() {
  document.getElementById("page-kicker").textContent = `NovaSkill · ${DATA.observation}`;
}

function renderDecision() {
  const period = periodById(state.periodId);
  document.getElementById("decision-lead").textContent =
    `${DATA.recommendation.decision} Нужно ${DATA.staffing.shiftNeed} менеджеров в смене, ${DATA.staffing.staff52} человек на 5/2 и ${DATA.staffing.staffReserve} с резервом.`;

  const kpis = [
    { value: String(period.warm), label: `тёплых контактов в день · ${period.label}` },
    { value: String(period.hot), label: `горячих заявок в день · ${period.label}` },
    { value: DATA.sla.medianFirstTouch, label: "медиана первого касания" },
    { value: `${DATA.timing.eveningShare}%`, label: `контактов с ${DATA.timing.eveningWindow}` },
  ];

  document.getElementById("kpi-grid").innerHTML = kpis
    .map((item) => `<article class="card"><strong>${item.value}</strong><span>${item.label}</span></article>`)
    .join("");
}

function renderPeriodSwitch() {
  document.getElementById("period-switch").innerHTML = DATA.periods
    .map(
      (period) =>
        `<button type="button" role="tab" data-period="${period.id}" aria-selected="${period.id === state.periodId}">${period.label}</button>`
    )
    .join("");
}

function renderFlow() {
  const maxValue = Math.max(...DATA.periods.flatMap((period) => [period.warm, period.hot]));
  document.getElementById("flow-chart").innerHTML = DATA.periods
    .map((period) => {
      const warmHeight = Math.max(Math.round((period.warm / maxValue) * 160), 8);
      const hotHeight = Math.max(Math.round((period.hot / maxValue) * 160), 8);
      const active = period.id === state.periodId ? "is-active" : "";
      return `<div class="bar-col">
        <div class="bar-pair">
          <div class="bar-stack">
            <strong>${period.warm}</strong>
            <div class="bar ${active}" style="height:${warmHeight}px" title="Тёплые: ${period.warm}"></div>
          </div>
          <div class="bar-stack">
            <strong>${period.hot}</strong>
            <div class="bar hot ${active}" style="height:${hotHeight}px" title="Горячие: ${period.hot}"></div>
          </div>
        </div>
        <span>${period.label}</span>
      </div>`;
    })
    .join("");
}

function renderTiming() {
  const items = [
    { value: `${DATA.timing.eveningShare}%`, label: `контактов приходят с ${DATA.timing.eveningWindow}` },
    { value: `${DATA.timing.workDays} дней`, label: "отдел обрабатывает заявки каждую неделю" },
    { value: `${DATA.timing.launchPeakDays} дня`, label: "обычно длится пиковая нагрузка запуска" },
    { value: `${DATA.peaks.launchAvg} / ${DATA.peaks.launchMax}`, label: "среднее и максимальный пик контактов в день запуска" },
    { value: String(DATA.peaks.hotPeak), label: "пиковое количество горячих заявок за день" },
    { value: String(DATA.peaks.augustHotRatio).replace(".", ","), label: "тёплых контактов на одну горячую заявку в августе" },
  ];
  document.getElementById("timing-grid").innerHTML = items
    .map((item) => `<article class="stat"><strong>${item.value}</strong><span>${item.label}</span></article>`)
    .join("");
}

function renderTeam() {
  const items = [
    { value: String(DATA.team.headcount), label: "менеджеров в штате подрядчика" },
    { value: String(DATA.team.avgOnShift).replace(".", ","), label: "менеджеров в смене в среднем" },
    { value: String(DATA.team.callsPerManager), label: "попыток звонка на менеджера в день" },
    { value: String(DATA.team.messagesPerManager), label: "сообщений на менеджера в день" },
    { value: `${DATA.team.phoneMinutes} мин`, label: "телефон полностью, включая гудки" },
    { value: `${String(DATA.team.activityHours).replace(".", ",")} ч`, label: "зафиксированная активность на менеджера в день" },
    { value: `${DATA.sla.reply15}%`, label: "получают ответ за 15 минут" },
    { value: `${DATA.sla.reply3h}%`, label: "получают ответ за 3 рабочих часа" },
    { value: `${DATA.sla.autoFirst}%`, label: "входящих сообщений сначала закрывает только автоматика" },
  ];
  document.getElementById("team-grid").innerHTML = items
    .map((item) => `<article class="stat"><strong>${item.value}</strong><span>${item.label}</span></article>`)
    .join("");
}

function renderFunnelSwitch() {
  document.getElementById("funnel-switch").innerHTML = Object.values(DATA.funnels)
    .map(
      (funnel) =>
        `<button type="button" role="tab" data-funnel="${funnel.id}" aria-selected="${funnel.id === state.funnelId}">${funnel.label}</button>`
    )
    .join("");
}

function renderFunnel() {
  const funnel = DATA.funnels[state.funnelId];
  document.getElementById("funnel-view").innerHTML = funnel.steps
    .map((step) => {
      const width = Math.round((step.value / funnel.base) * 100);
      return `<div class="funnel-step">
        <div>
          <strong>${step.value}</strong>
          <span>из ${funnel.base}: ${step.label}</span>
        </div>
        <div class="funnel-track"><div class="funnel-fill" style="width:${width}%"></div></div>
      </div>`;
    })
    .join("");
}

function renderStaff() {
  const items = [
    { value: String(DATA.staffing.shiftNeed), label: "менеджеров в смене: 48 часов работы и 7 часов на человека" },
    { value: String(DATA.staffing.staff52), label: "человек в базовом штате на графике 5/2" },
    { value: String(DATA.staffing.staffReserve), label: "штат с резервом на отпуска, болезни и пики" },
  ];
  document.getElementById("staff-grid").innerHTML = items
    .map((item) => `<article class="stat"><strong>${item.value}</strong><span>${item.label}</span></article>`)
    .join("");

  document.getElementById("staff-formula").textContent =
    `Допущения: текущий поток требует около ${DATA.staffing.usefulHours} часов полезной работы в день; один менеджер даёт около ${DATA.staffing.hoursPerManager} полезных часов за смену; отдел работает ${DATA.staffing.deptDays} дней в неделю; сотрудник — ${DATA.staffing.employeeShifts} смен в неделю. Для покрытия 7 дней сменой из ${DATA.staffing.shiftNeed} человек нужно ${DATA.staffing.shiftNeed * DATA.staffing.deptDays} смен, на графике 5/2 это ${DATA.staffing.staff52} человек.`;
}

function renderLoad() {
  const managers = state.managersOnShift;
  const available = managers * DATA.staffing.hoursPerManager;
  const load = DATA.staffing.usefulHours / managers;
  const status = staffingStatus(managers);
  document.getElementById("shift-value").textContent = String(managers);
  document.getElementById("shift-slider").value = String(managers);
  document.getElementById("load-card").innerHTML = `
    <strong class="status-${status.key}">${status.label}</strong>
    <span>Доступно ${usefulHoursLabel(available)} при потребности ${DATA.staffing.usefulHours} часов. Нагрузка на человека: ${formatHours(load)} ч.</span>
  `;
}

function renderRecommendation() {
  document.getElementById("recommendation-body").innerHTML = `
    <p><strong>${DATA.recommendation.decision}</strong></p>
    <p>${DATA.recommendation.why}</p>
    <p>${DATA.recommendation.how}</p>
  `;
}

function renderAll() {
  renderKicker();
  renderDecision();
  renderPeriodSwitch();
  renderFlow();
  renderTiming();
  renderTeam();
  renderFunnelSwitch();
  renderFunnel();
  renderStaff();
  renderLoad();
  renderRecommendation();
}

document.getElementById("period-switch").addEventListener("click", (event) => {
  const button = event.target.closest("[data-period]");
  if (!button) return;
  state.periodId = button.dataset.period;
  renderDecision();
  renderPeriodSwitch();
  renderFlow();
});

document.getElementById("funnel-switch").addEventListener("click", (event) => {
  const button = event.target.closest("[data-funnel]");
  if (!button) return;
  state.funnelId = button.dataset.funnel;
  renderFunnelSwitch();
  renderFunnel();
});

document.getElementById("shift-slider").addEventListener("input", (event) => {
  state.managersOnShift = Number(event.target.value);
  renderLoad();
});

document.getElementById("btn-recommendation").addEventListener("click", () => {
  const block = document.getElementById("block-recommendation");
  block.hidden = false;
  block.scrollIntoView({ behavior: "smooth", block: "start" });
});

const slider = document.getElementById("shift-slider");
slider.min = String(DATA.staffing.minManagers);
slider.max = String(DATA.staffing.maxManagers);
slider.value = String(DATA.staffing.defaultManagers);

renderAll();
