(function () {
  "use strict";

  const salonTypes = {
    celebrity: {
      label: "名人观点",
      title: "宏观周期与家庭资产配置私享会",
      subtitle: "知名经济学家 + 资深基金经理，拆解下一阶段资产配置逻辑。",
      date: "6月18日 14:00",
      place: "线上直播 + 小范围圆桌",
      seats: "剩余 18 席",
      image:
        "linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0.62)), url('https://images.unsplash.com/photo-1515168833906-d2a3b82b302b?auto=format&fit=crop&w=900&q=80') center / cover",
      detailImage:
        "linear-gradient(145deg, rgba(0,0,0,0.2), rgba(0,0,0,0.72)), url('https://images.unsplash.com/photo-1515169067865-5387ec356754?auto=format&fit=crop&w=900&q=80') center / cover",
      highlights: [
        ["名人分享", "经济学家解读宏观周期与政策窗口"],
        ["圆桌问答", "基金经理回答用户真实配置问题"],
        ["观点沉淀", "会后生成按资产分类的观点摘要"],
        ["顾问跟进", "支持一对一解释观点与组合建议"],
      ],
    },
    asset: {
      label: "好资产",
      title: "稳健增强资产配置闭门会",
      subtitle: "围绕固收增强、红利策略和多资产组合，精选可跟进的私享资产。",
      date: "6月25日 15:00",
      place: "线上专场",
      seats: "剩余 12 席",
      image:
        "linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0.64)), url('https://images.unsplash.com/photo-1560221328-12fe60f83ab8?auto=format&fit=crop&w=900&q=80') center / cover",
      detailImage:
        "linear-gradient(145deg, rgba(0,0,0,0.12), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80') center / cover",
      highlights: [
        ["优质资产", "展示资产逻辑、风险等级与适配人群"],
        ["专属额度", "部分资产开放限时咨询名额"],
        ["组合视角", "从单品推荐升级到家庭资产组合"],
        ["风险前置", "报名前确认风险提示与适当性要求"],
      ],
    },
    offline: {
      label: "线下体验",
      title: "城市高端客户线下沙龙",
      subtitle: "私密场地、圈层交流、客户经理陪同，沉浸式体验理财服务。",
      date: "7月6日 13:30",
      place: "上海外滩私享空间",
      seats: "剩余 8 席",
      image:
        "linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0.62)), url('https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80') center / cover",
      detailImage:
        "linear-gradient(145deg, rgba(0,0,0,0.08), rgba(0,0,0,0.72)), url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80') center / cover",
      highlights: [
        ["线下体验", "高端场地与私密交流环境"],
        ["圈层交流", "同风险偏好客户参与圆桌讨论"],
        ["现场签到", "报名通过后生成入场凭证"],
        ["会后服务", "现场顾问继续跟进资产配置需求"],
      ],
    },
  };

  const insights = [
    ["权益基金", "陈睿", "权益资产不能只追主题，盈利质量与分红能力会越来越重要。"],
    ["固收增强", "林安", "利率波动阶段，更需要通过久期、信用和流动性分层管理组合。"],
    ["黄金资产", "周宁", "黄金适合承担组合防御层，但不宜替代长期成长性资产。"],
    ["海外资产", "许清", "海外配置的价值在于分散风险，核心是比例控制与汇率敏感度。"],
  ];

  const assets = [
    ["稳健固收增强组合", "中低风险", "适合希望降低波动、保留一定增强收益空间的用户。"],
    ["红利质量精选策略", "中风险", "聚焦现金流稳健、分红质量较高的权益资产。"],
    ["全球多资产平衡计划", "中风险", "覆盖权益、债券、黄金与海外资产，强调组合分散。"],
  ];

  const timelineSteps = [
    ["已提交", "报名信息已提交，等待客户经理确认。"],
    ["审核通过", "已获得席位，请确认参加并留意提醒。"],
    ["待签到", "活动前展示入场码、路线和注意事项。"],
    ["已结束", "会后总结已生成，可查看观点和后续资产。"],
  ];

  const params = new URLSearchParams(window.location.search);
  let currentType = salonTypes[params.get("type")] ? params.get("type") : "celebrity";
  let currentView = ["home", "detail", "signup", "progress", "summary"].includes(params.get("view"))
    ? params.get("view")
    : "home";
  let progressIndex = Number(params.get("progress") || localStorage.getItem("salon.progress") || 0);
  let signupName = params.get("name") || localStorage.getItem("salon.name") || "";

  const featuredSalon = document.querySelector("#featuredSalon");
  const detailHero = document.querySelector("#detailHero");
  const highlightGrid = document.querySelector("#highlightGrid");
  const assetFilter = document.querySelector("#assetFilter");
  const insightList = document.querySelector("#insightList");
  const assetList = document.querySelector("#assetList");
  const signupSalonName = document.querySelector("#signupSalonName");
  const progressSalonName = document.querySelector("#progressSalonName");
  const progressStatus = document.querySelector("#progressStatus");
  const progressDesc = document.querySelector("#progressDesc");
  const progressHint = document.querySelector("#progressHint");
  const timeline = document.querySelector("#timeline");
  const submitSignupButton = document.querySelector("#submitSignupButton");
  const advanceProgressButton = document.querySelector("#advanceProgressButton");
  const riskConfirm = document.querySelector("#riskConfirm");
  const userName = document.querySelector("#userName");
  const userPhone = document.querySelector("#userPhone");

  init();

  function init() {
    bindEvents();
    renderAll();
    switchView(currentView);
  }

  function bindEvents() {
    document.querySelectorAll("[data-type]").forEach((button) => {
      button.addEventListener("click", () => {
        currentType = button.dataset.type;
        renderAll();
      });
    });

    document.querySelectorAll("[data-tab]").forEach((button) => {
      button.addEventListener("click", () => switchView(button.dataset.tab));
    });

    document.querySelectorAll("[data-action]").forEach((button) => {
      button.addEventListener("click", () => switchView(button.dataset.action));
    });

    document.querySelector("#openProgressButton").addEventListener("click", () => switchView("progress"));
    submitSignupButton.addEventListener("click", submitSignup);
    advanceProgressButton.addEventListener("click", advanceProgress);
  }

  function renderAll() {
    renderTabs();
    renderFeaturedSalon();
    renderDetail();
    renderInsights();
    renderAssets();
    renderProgress();
  }

  function renderTabs() {
    document.querySelectorAll("[data-type]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.type === currentType);
    });

    document.querySelectorAll("[data-tab]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.tab === currentView);
    });
  }

  function renderFeaturedSalon() {
    const salon = salonTypes[currentType];
    featuredSalon.style.setProperty("--salon-image", salon.image);
    featuredSalon.innerHTML = `
      <span class="pill">${salon.label}</span>
      <h3>${salon.title}</h3>
      <p>${salon.subtitle}</p>
      <div class="meta-row">
        <span>${salon.date}</span>
        <span>${salon.place}</span>
        <span>${salon.seats}</span>
      </div>
    `;
    signupSalonName.textContent = salon.title;
  }

  function renderDetail() {
    const salon = salonTypes[currentType];
    detailHero.style.setProperty("--detail-image", salon.detailImage);
    detailHero.innerHTML = `
      <span class="pill">${salon.label}</span>
      <h2>${salon.title}</h2>
      <p>${salon.subtitle}</p>
      <div class="meta-row">
        <span>${salon.date}</span>
        <span>${salon.place}</span>
        <span>${salon.seats}</span>
      </div>
    `;

    highlightGrid.innerHTML = salon.highlights
      .map(([title, desc]) => `<article class="highlight-item"><strong>${title}</strong><span>${desc}</span></article>`)
      .join("");
  }

  function renderInsights(filter = "全部") {
    const filters = ["全部", ...new Set(insights.map(([type]) => type))];
    assetFilter.innerHTML = filters
      .map((item) => `<button class="${item === filter ? "is-active" : ""}" type="button">${item}</button>`)
      .join("");

    assetFilter.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => renderInsights(button.textContent));
    });

    insightList.innerHTML = insights
      .filter(([type]) => filter === "全部" || type === filter)
      .map(
        ([type, speaker, content]) => `
          <article class="insight-item">
            <strong>${speaker} · ${type}</strong>
            <p>${content}</p>
          </article>
        `,
      )
      .join("");
  }

  function renderAssets() {
    assetList.innerHTML = assets
      .map(
        ([name, risk, desc]) => `
          <article class="asset-item">
            <div>
              <strong>${name}</strong>
              <p>${desc}</p>
            </div>
            <span class="risk-tag">${risk}</span>
          </article>
        `,
      )
      .join("");
  }

  function renderProgress() {
    const salon = salonTypes[currentType];
    const activeStep = timelineSteps[Math.min(progressIndex, timelineSteps.length - 1)];
    const hasSignup = progressIndex > 0 || signupName;

    progressSalonName.textContent = hasSignup ? salon.title : "尚未选择私享会";
    progressStatus.textContent = hasSignup ? activeStep[0] : "未报名";
    progressDesc.textContent = hasSignup ? activeStep[1] : "提交报名后，可在这里查看审核、确认、签到和会后总结。";
    progressHint.textContent = hasSignup ? activeStep[0] : "待提交";

    timeline.innerHTML = timelineSteps
      .map(([title, desc], index) => {
        const state = index < progressIndex ? "is-done" : index === progressIndex ? "is-current" : "";
        return `
          <div class="timeline-step ${hasSignup ? state : ""}">
            <div>
              <strong>${title}</strong>
              <span>${desc}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function submitSignup() {
    if (!userName.value.trim() || !userPhone.value.trim()) {
      alert("请先填写姓名和手机号。");
      return;
    }

    if (!riskConfirm.checked) {
      alert("请先确认风险提示。");
      return;
    }

    signupName = userName.value.trim();
    progressIndex = 1;
    localStorage.setItem("salon.name", signupName);
    localStorage.setItem("salon.progress", String(progressIndex));
    renderProgress();
    switchView("progress");
  }

  function advanceProgress() {
    progressIndex = Math.min(progressIndex + 1, timelineSteps.length - 1);
    localStorage.setItem("salon.progress", String(progressIndex));
    renderProgress();
  }

  function switchView(view) {
    const normalized = view === "signup" ? "signup" : view;
    currentView = normalized;
    document.querySelector(".phone-shell").dataset.view = normalized;

    document.querySelectorAll(".view").forEach((section) => section.classList.remove("is-active"));
    document.querySelector(`#${normalized}View`)?.classList.add("is-active");
    renderTabs();
  }
})();
