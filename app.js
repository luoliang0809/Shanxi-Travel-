const appState = {
  destination: "山西全省",
  days: "5天4晚",
  travelDate: "还没定，先看大致建议",
  peopleType: "朋友",
  interests: ["第一次来", "古建寺庙", "面食美食"],
  transport: "高铁 + 打车",
  budget: "普通",
  currentStatus: "还没出发",
  currentScreen: "home",
  pendingEntryMode: null,
  lastResult: null
};

const destinations = [
  { name: "山西全省", desc: "第一次来先走成熟经典线", tags: ["经典线", "跨城", "稳妥"] },
  { name: "太原", desc: "山西入门第一站，适合半日和中转", tags: ["晋祠", "博物馆", "面食"] },
  { name: "大同", desc: "石窟、古城、辽金古建浓度高", tags: ["云冈", "古城", "悬空寺"] },
  { name: "晋中", desc: "平遥古城和晋商文化核心区", tags: ["平遥", "乔家", "双林寺"] },
  { name: "忻州", desc: "五台山礼佛和边塞文化方向", tags: ["五台山", "雁门关", "慢游"] },
  { name: "临汾", desc: "壶口瀑布、广胜寺、根祖文化", tags: ["壶口", "广胜寺", "洪洞"] },
  { name: "运城", desc: "晋南古建和关公文化方向", tags: ["永乐宫", "关帝庙", "盐湖"] },
  { name: "长治", desc: "太行山水和晋东南古建", tags: ["八泉峡", "法兴寺", "太行"] },
  { name: "晋城", desc: "皇城相府、古堡、山地风景", tags: ["皇城相府", "王莽岭", "古堡"] },
  { name: "吕梁", desc: "黄河风情和碛口古镇", tags: ["碛口", "黄河", "自驾"] },
  { name: "朔州", desc: "应县木塔和边塞方向", tags: ["应县木塔", "广武", "长城"] },
  { name: "阳泉", desc: "娘子关和短途周边游", tags: ["娘子关", "藏山", "轻周边"] }
];

const formConfig = [
  {
    key: "destination",
    title: "📍 目的地",
    helper: "可以选山西全省，也可以只选一个城市。",
    options: destinations.map((item) => item.name),
    wide: ["山西全省"]
  },
  {
    key: "days",
    title: "🗓️ 玩几天",
    options: ["半天", "1天", "2天1晚", "3天2晚", "4天3晚", "5天4晚", "6天5晚", "7天以上"]
  },
  {
    key: "travelDate",
    title: "📅 什么时候去",
    options: ["今天", "明天", "本周末", "自定义日期", "还没定，先看大致建议"],
    wide: ["还没定，先看大致建议"]
  },
  {
    key: "peopleType",
    title: "👥 和谁去",
    options: ["一个人", "情侣", "朋友", "亲子", "父母长辈", "摄影爱好者", "古建爱好者", "第一次来山西的小白"]
  },
  {
    key: "interests",
    title: "❤️ 兴趣偏好",
    helper: "这里支持多选，建议选 2 到 4 个就够了。",
    multi: true,
    max: 4,
    options: ["第一次来", "古建寺庙", "石窟佛教", "晋商大院", "黄河风光", "太行山水", "五台山礼佛", "面食美食", "拍照打卡", "小众深度", "轻松慢游", "特种兵打卡", "黑神话同款古建"]
  },
  {
    key: "transport",
    title: "🚗 交通方式",
    options: ["公共交通", "高铁 + 打车", "自驾", "包车", "还不确定，帮我推荐"],
    wide: ["还不确定，帮我推荐"]
  },
  {
    key: "budget",
    title: "💰 预算",
    options: ["省钱", "普通", "舒适", "轻奢"]
  },
  {
    key: "currentStatus",
    title: "🧭 当前状态",
    helper: "这个会直接影响路线强度和是否推荐跨城。",
    options: ["还没出发", "刚到目的地", "已经玩了半天", "临时想多待一天", "天气不好想换路线", "带老人孩子不想太累", "只是中转，不想走太远", "行李还在身上"],
    wide: ["天气不好想换路线", "带老人孩子不想太累", "只是中转，不想走太远", "行李还在身上"]
  }
];

const quickRoutes = [
  {
    title: "山西5天4晚",
    note: "第一次来最稳",
    action: () => applyPreset({
      destination: "山西全省",
      days: "5天4晚",
      peopleType: "朋友",
      interests: ["第一次来", "古建寺庙", "面食美食"],
      transport: "高铁 + 打车",
      budget: "普通",
      currentStatus: "还没出发"
    })
  },
  {
    title: "太原半日游",
    note: "中转也能玩明白",
    action: () => applyPreset({
      destination: "太原",
      days: "半天",
      peopleType: "第一次来山西的小白",
      interests: ["第一次来", "轻松慢游"],
      transport: "高铁 + 打车",
      budget: "普通",
      currentStatus: "只是中转，不想走太远"
    })
  },
  {
    title: "大同2日游",
    note: "石窟古城不瞎赶",
    action: () => applyPreset({
      destination: "大同",
      days: "2天1晚",
      peopleType: "朋友",
      interests: ["石窟佛教", "拍照打卡"],
      transport: "高铁 + 打车",
      budget: "普通",
      currentStatus: "还没出发"
    })
  },
  {
    title: "平遥1日游",
    note: "不是只逛商业街",
    action: () => applyPreset({
      destination: "晋中",
      days: "1天",
      peopleType: "情侣",
      interests: ["晋商大院", "拍照打卡"],
      transport: "高铁 + 打车",
      budget: "普通",
      currentStatus: "还没出发"
    })
  },
  {
    title: "五台山2日",
    note: "慢一点更对味",
    action: () => applyPreset({
      destination: "忻州",
      days: "2天1晚",
      peopleType: "父母长辈",
      interests: ["五台山礼佛", "轻松慢游"],
      transport: "包车",
      budget: "舒适",
      currentStatus: "还没出发"
    })
  },
  {
    title: "亲子轻松游",
    note: "强度自动降低",
    action: () => applyPreset({
      destination: "山西全省",
      days: "3天2晚",
      peopleType: "亲子",
      interests: ["第一次来", "轻松慢游"],
      transport: "高铁 + 打车",
      budget: "普通",
      currentStatus: "带老人孩子不想太累"
    })
  },
  {
    title: "运城2日游",
    note: "晋南古建更扎实",
    action: () => applyPreset({
      destination: "运城",
      days: "2天1晚",
      peopleType: "朋友",
      interests: ["古建寺庙", "拍照打卡"],
      transport: "自驾",
      budget: "普通",
      currentStatus: "还没出发"
    })
  },
  {
    title: "临汾2日游",
    note: "壶口人文二选一",
    action: () => applyPreset({
      destination: "临汾",
      days: "2天1晚",
      peopleType: "朋友",
      interests: ["黄河风光", "小众深度"],
      transport: "包车",
      budget: "普通",
      currentStatus: "还没出发"
    })
  }
];

const cityPlaybook = {
  "太原": {
    title: "太原城市落地玩法",
    routeNodes: ["太原", "晋祠", "钟楼街"],
    tags: ["城市线", "人文", "逛吃"],
    stayTips: [
      "第一次来优先住柳巷、钟楼街或迎泽区，晚上吃饭和回酒店最顺。",
      "如果第二天一早要走，高铁党可以住太原南站附近。"
    ],
    mealAdvice: [
      "正餐优先吃刀削面、过油肉、羊杂割，不要一开始就把自己吃成小吃拼盘。",
      "柳巷和钟楼街适合晚上逛吃，但第一顿更建议先吃一顿热乎正餐。"
    ],
    weather: [
      "春秋早晚温差明显，白天走人文线舒服，晚上加一件薄外套更稳。",
      "夏天中午不建议在室外硬走太久。"
    ],
    clothing: [
      "舒服好走的鞋最重要，晋祠比很多人想象中更费脚。",
      "带个充电宝和水杯，太原短线很适合边走边调节节奏。"
    ],
    traffic: [
      "市区内以打车或网约车最省心，公共交通也能到，但会更耗时间。",
      "半天和1天版本都不建议再跨去平遥。"
    ],
    spotGuides: [
      "晋祠重点看圣母殿、鱼沼飞梁、古树名泉，不要当普通公园走一圈就出来。",
      "钟楼街适合放在晚上，白天主要价值不大。"
    ],
    localWarnings: [
      "太原最怕行程排散，看起来点不多，实际上来回折返很浪费。",
      "只有半天时，宁可只保一个核心点，也别又博物馆又晋祠又商圈。"
    ]
  },
  "大同": {
    title: "大同石窟古城线",
    routeNodes: ["大同", "云冈石窟", "大同古城"],
    tags: ["古建", "石窟", "夜景"],
    stayTips: [
      "建议住古城边上，晚上吃饭和第二天出发都方便。",
      "第一晚尽量别住太偏，不然来回成本很高。"
    ],
    mealAdvice: [
      "大同正餐可以抓烧麦、刀削面、铜火锅，浑源凉粉更适合搭配吃。",
      "古城内晚饭更顺路，不建议专门为了网红店跨区。"
    ],
    weather: [
      "大同春秋晚间风感很强，夜景好看但更冷。",
      "冬天体感明显比太原低，别轻装。"
    ],
    clothing: [
      "防风外套和好走的鞋都很重要，云冈和古城都费脚。",
      "夏天也建议带一件薄外套，晚上会用得上。"
    ],
    traffic: [
      "云冈石窟适合上午去，打车最省事。",
      "悬空寺和应县木塔更适合自驾或包车二选一，不建议同天全塞。"
    ],
    spotGuides: [
      "云冈重点不是只看大佛，而是看北魏造像风格的变化。",
      "华严寺更适合古建爱好者，普通游客优先级低于云冈。"
    ],
    localWarnings: [
      "大同最怕贪心，把云冈、古城、悬空寺、应县木塔全压进同一天。",
      "转场多了，反而每个点都只看个皮毛。"
    ]
  },
  "晋中": {
    title: "平遥古城主线",
    routeNodes: ["晋中", "平遥古城", "城墙"],
    tags: ["古城", "晋商", "夜景"],
    stayTips: [
      "想看夜景和清晨，最好住一晚。",
      "拖箱党更适合住古城边缘，不建议深拖进石板路。"
    ],
    mealAdvice: [
      "平遥牛肉更适合尝鲜，不建议拿它顶一顿完整正餐。",
      "正餐补一个热菜和主食，体验会比只吃小吃舒服很多。"
    ],
    weather: [
      "古城暴走对体力要求比看起来高，夏天中午尤其耗人。",
      "下雨时石板路更滑，行程要收一点。"
    ],
    clothing: [
      "轻便好走的鞋最重要。",
      "如果计划拍夜景，晚上加一件外套更稳。"
    ],
    traffic: [
      "高铁到平遥后，先进住处再进城逛，比拖着行李乱走舒服很多。",
      "1天版本不建议再外挂乔家大院。"
    ],
    spotGuides: [
      "平遥重点不是商业街，而是城墙、票号、县衙构成的完整古城系统。",
      "第一次来先看主线，再逛街。"
    ],
    localWarnings: [
      "平遥最怕把大部分时间都花在拍照店和商业街上。",
      "古城体验好不好，很大程度取决于你有没有住一晚和路线顺不顺。"
    ]
  },
  "忻州": {
    title: "五台山慢游线",
    routeNodes: ["忻州", "五台山", "寺庙线"],
    tags: ["礼佛", "慢游", "山地"],
    stayTips: [
      "五台山建议住一晚，不适合走马观花。",
      "长辈和礼佛线更要住得近、住得稳。"
    ],
    mealAdvice: [
      "山里吃饭别拖太晚，优先稳妥热食。",
      "礼佛线不建议为了打卡美食专门绕远。"
    ],
    weather: [
      "山里体感会更冷，春秋尤其明显。",
      "雨天和大风天都要主动降低行程强度。"
    ],
    clothing: [
      "防风外套、长裤、舒适防滑鞋都要备好。",
      "带长辈时，保暖和补水优先级比拍照更高。"
    ],
    traffic: [
      "五台山更适合包车或自驾，纯公共交通体验一般。",
      "当天往返不建议排太满。"
    ],
    spotGuides: [
      "五台山不是普通景区打卡，重点是放慢节奏和礼佛氛围。",
      "别把它排成赶景点的一天。"
    ],
    localWarnings: [
      "五台山最怕赶，越赶越没体验。",
      "长辈线和亲子线都要主动减内容。"
    ]
  },
  "长治": {
    title: "长治上党文化与太行体验线",
    routeNodes: ["长治", "上党门", "长治博物馆"],
    tags: ["上党文化", "太行", "城市线"],
    stayTips: [
      "第一次来长治，优先住潞州区老城片区、上党门周边或主商圈附近，晚上吃饭和第二天出发都顺。",
      "如果第二天要去八泉峡，自驾或包车更适合住市区偏东南、出城更顺的位置。"
    ],
    mealAdvice: [
      "长治更适合先吃一顿稳妥正餐，再补地方小吃，不建议把两天都吃成零散打卡。",
      "潞州区老城片区更适合排第一顿，顺路、稳定，也更像本地人会去的吃法。"
    ],
    weather: [
      "长治春秋早晚温差明显，市区还好，去太行山水方向体感会更凉。",
      "下雨时山路、峡谷和石阶都要主动收强度，不适合硬拼完整日程。"
    ],
    clothing: [
      "市区线以舒服好走的鞋 + 一件可增减外套为主。",
      "如果要去八泉峡或山路段，防滑鞋和轻便外套优先级更高。"
    ],
    traffic: [
      "长治市区内适合打车 + 步行，少折返会比坐碎公交省心很多。",
      "八泉峡这类太行山水线更适合自驾或包车，纯公共交通会明显压缩游玩时间。"
    ],
    spotGuides: [
      "上党门是长治城市记忆的入口，适合和长治博物馆放在同一天看，先把上党文化主线立住。",
      "法兴寺、崇庆寺更适合古建爱好者，不建议在公共交通条件一般时硬塞太多县域点。"
    ],
    localWarnings: [
      "长治最怕把市区文化线和太行远线硬塞进同一天，最后大半时间都浪费在路上。",
      "第一次来长治，不建议一上来就把所有古建和山水都堆满，先选一条主线更值。"
    ]
  }
};

function createDayPlan(data) {
  return data;
}

function getCurrentDestinationMeta() {
  return destinations.find((item) => item.name === appState.destination);
}

function renderQuickRoutes() {
  const container = document.getElementById("quickRoutes");
  if (!container) return;
  container.innerHTML = quickRoutes.map((item) => `
    <button class="quick-pill" data-quick="${item.title}">
      <strong>${item.title}</strong>
      <small>${item.note}</small>
    </button>
  `).join("");

  container.querySelectorAll("[data-quick]").forEach((btn, index) => {
    btn.addEventListener("click", quickRoutes[index].action);
  });
}

function renderForm() {
  const container = document.getElementById("formSections");
  if (!container) return;

  container.innerHTML = formConfig.map((section) => `
    <section data-section-key="${section.key}">
      <h3>${section.title}</h3>
      <div class="${section.multi ? "chip-grid" : "choice-grid"}" data-group="${section.key}">
        ${section.options.map((option) => {
          const selected = section.multi
            ? appState[section.key].includes(option)
            : appState[section.key] === option;
          const wide = section.wide?.includes(option) ? "wide" : "";
          return `<button class="option-btn ${selected ? "selected" : ""} ${wide}" data-key="${section.key}" data-value="${option}">${option}</button>`;
        }).join("")}
      </div>
      ${section.helper ? `<p class="helper">${section.helper}</p>` : ""}
    </section>
  `).join("");

  container.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleOptionSelect(btn));
  });
}

function handleOptionSelect(btn) {
  const { key, value } = btn.dataset;
  const config = formConfig.find((item) => item.key === key);
  if (!config) return;

  if (config.multi) {
    const selected = new Set(appState[key]);
    if (selected.has(value)) {
      selected.delete(value);
    } else {
      if (selected.size >= (config.max || 99)) {
        showToast(`兴趣偏好最多选 ${config.max} 个`);
        return;
      }
      selected.add(value);
    }
    appState[key] = Array.from(selected);
  } else {
    appState[key] = value;
  }

  if (key === "destination") {
    appState.pendingEntryMode = null;
    if (value !== "山西全省" && ["5天4晚", "6天5晚", "7天以上"].includes(appState.days)) {
      appState.days = "2天1晚";
    }
  }

  renderForm();
}

function scrollToDestinationSection() {
  const section = document.querySelector('[data-section-key="destination"]');
  if (!section) return;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openEntryFlow(entryType) {
  appState.pendingEntryMode = entryType;
  appState.destination = entryType === "province" ? "山西全省" : "";
  switchScreen("form");
  renderForm();
  requestAnimationFrame(() => scrollToDestinationSection());
}

function applyPreset(preset) {
  Object.assign(appState, preset);
  appState.pendingEntryMode = null;
  renderForm();
  switchScreen("form");
}

function switchScreen(screen) {
  appState.currentScreen = screen;
  document.querySelectorAll(".screen").forEach((item) => {
    item.classList.toggle("active", item.id === `screen-${screen}`);
  });
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.nav === screen);
  });
}

function showToast(text) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = text;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 1800);
}

function isCityMode() {
  return appState.destination && appState.destination !== "山西全省";
}

function getSceneArt(title, routeNodes = [], compact = false) {
  const text = `${title} ${routeNodes.join(" ")}`;
  if (/云冈|石窟|大佛|石刻/.test(text)) return "./day-icon-grotto.svg";
  if (/悬空寺|木塔|宝塔|双塔/.test(text)) return "./day-icon-pagoda.svg";
  if (/平遥|古城|城墙|老城|夜景|街区/.test(text)) return "./day-icon-citywall.svg";
  if (/博物馆|博物院|展馆/.test(text)) return "./day-icon-museum.svg";
  if (/盐湖|沾河|河畔|湖/.test(text)) return "./day-icon-lake.svg";
  if (/黄河|壶口|瀑布|八泉峡|太行|山水|峡谷/.test(text)) return "./day-icon-waterfall.svg";
  if (/五台山|礼佛|寺|庙|关帝庙|永乐宫|晋祠|华严寺|善化寺/.test(text)) return "./day-icon-temple.svg";
  return compact ? "./day-icon-citywall.svg" : "./day-icon-temple.svg";
}

function createRejectedResult(title, profile, alternatives = []) {
  return {
    status: "rejected",
    title,
    profile,
    routeNodes: [],
    tags: ["需要调整"],
    fitReason: ["系统判断当前条件下，先把范围收一收会更落地。"],
    dailyPlan: [],
    avoid: [],
    traffic: alternatives.map((item) => `可改成：${item}`),
    stayTips: [],
    mealAdvice: [],
    weather: [],
    clothing: [],
    spotGuides: [],
    localWarnings: [],
    budget: [],
    feasibility: ["先把路线收顺，再生成会更准。"],
    adjustButtons: ["改成单城市玩法"]
  };
}

function uniqueList(list = []) {
  return [...new Set(list.filter(Boolean))];
}

function decorateSentence(base, extra) {
  return extra ? `${base} ${extra}` : base;
}

function buildAudienceProfile() {
  const map = {
    "一个人": {
      tag: "一个人不慌",
      profile: "这版会更强调路线清楚、晚上回得轻松、吃饭一个人也不尴尬，不会为了热闹感把自己排得很狼狈。",
      fitReason: "一个人出行最值钱的是顺路和安全感，所以系统会主动减少晚上的远折返。",
      stay: "一个人优先住主商圈、地标附近或高铁站通达顺的区域，晚上回去更稳。",
      meal: "一个人吃饭别贪多，1 个主食 + 1 个热菜或 1 份浇头面最稳，省得点散了吃不完。",
      day: (plan) => ({
        evening: plan.title.includes("古城") ? "晚上留一段最顺路的夜景，再找一家单人友好的面馆或小馆慢慢吃，不硬撑第二场。" : "晚上以顺路散步 + 一顿热乎正餐收尾，尽量别为了第二个商圈再折返。",
        peopleNote: "一个人玩法最重要的是路线清楚、晚上不狼狈、吃饭不将就。",
        reminder: decorateSentence(plan.reminder, "夜间尽量围绕主商圈活动，别把回程拉得太碎。")
      })
    },
    "情侣": {
      tag: "氛围版",
      profile: "这版会把夜景、散步感和吃饭氛围放大一些，少塞一个点，换来更完整的白天主线和晚上记忆点。",
      fitReason: "情侣出行更适合把傍晚和夜景留出来，所以系统会主动压缩白天重复内容。",
      stay: "情侣更适合住夜景和晚饭片区附近，晚上不用赶，氛围感会好很多。",
      meal: "情侣别只顾打卡店，优先找环境稳、出菜顺的晋菜馆或古城边院落餐厅。",
      day: (plan) => ({
        evening: plan.title.includes("古城") || plan.title.includes("平遥") || plan.title.includes("大同")
          ? "晚上留给夜景、散步和一顿有氛围的晚餐，别把最好的时间耗在来回找店上。"
          : "晚上安排一段好逛的街区或河边散步，再接一顿环境更舒服的晚餐。",
        photoTip: "傍晚到蓝调时刻最出片，合照尽量放在光线软的时候，不要拖到人最多的时段。",
        peopleNote: "情侣线最值的不是多看一个点，而是把夜景、晚饭和回酒店这段体验做顺。"
      })
    },
    "朋友": {
      tag: "搭子版",
      profile: "这版默认更适合朋友搭子一起走，节奏会稳一点，但晚上会留出更多逛吃和聊天空间。",
      fitReason: "朋友同行最怕意见分散，所以系统会优先保主线，再把逛吃和夜景塞进顺路位置。",
      stay: "朋友出行住主商圈边最省心，晚上散伙或回酒店都方便。",
      meal: "朋友出行可以安排一顿更完整的晋菜正餐，菜式比纯小吃更容易吃得舒服。",
      day: () => ({
        peopleNote: "朋友线要的是整体体验顺，不是每个人都各自加一个想去的点。"
      })
    },
    "亲子": {
      tag: "亲子低强度",
      profile: "这版会把午休、热饭和洗手间方便度放在更前面，每天只保 1 到 2 个重点，不会让孩子后半程明显掉状态。",
      fitReason: "亲子线最怕中午没吃好、下午还硬顶，所以系统会主动留缓冲。",
      stay: "亲子更适合住电梯方便、周边吃饭稳、回酒店不绕的区域。",
      meal: "亲子线优先热饭、热汤和稳妥口味，别把孩子的第一顿安排成纯小吃拼盘。",
      day: (plan) => ({
        lunch: "中午一定先坐下来吃热饭，最好能顺手上个厕所、补水、稍微歇一会儿。",
        afternoon: "下午只保一个轻松内容，状态一般就直接回酒店午休，不为了完成度硬撑。",
        intensity: "低",
        peopleNote: "亲子线最重要的是上午抓重点、午后主动收，不要让后半天崩盘。",
        reminder: decorateSentence(plan.reminder, "带孩子时把补水、零食和午休看得比拍照更重要。")
      })
    },
    "父母长辈": {
      tag: "长辈舒适版",
      profile: "这版会明显减少台阶、折返和晚间赶路，把舒服度放在第一位，宁可少看一点，也不把老人拖累。",
      fitReason: "长辈线的关键不是看得多，而是一路都不狼狈，所以系统会主动减内容、减夜路。",
      stay: "长辈出行更适合住电梯、打车方便、回酒店近的区域。",
      meal: "长辈线优先热乎、软烂、出菜稳的店，少做排长队和重口尝鲜。",
      day: (plan) => ({
        afternoon: "下午优先保一个最值的内容，稍晚就往回收，不安排远折返。",
        evening: "晚上尽量在住处附近吃饭收尾，不排太晚的夜景和复杂步行。",
        intensity: "低",
        peopleNote: "长辈线最重要的是少台阶、少夜路、少换乘。",
        reminder: decorateSentence(plan.reminder, "保暖、防滑和热水比出片更重要。")
      })
    },
    "摄影爱好者": {
      tag: "出片版",
      profile: "这版会更看重光线和机位，不会把行程排得太碎，给你留真正能出片的早晚时间。",
      fitReason: "摄影线不是多去几个点，而是把对的时间留给对的场景。",
      stay: "摄影线优先住离清晨或夜景机位更近的位置，少把体力耗在路上。",
      meal: "摄影线吃饭不要拖太久，留出傍晚和蓝调时间更值。",
      day: (plan) => ({
        morning: decorateSentence(plan.morning, "如果这天主打拍照，尽量早点进场，避开最挤的时段。"),
        photoTip: "日出后 1 小时和日落前后最值得留时间，别把拍照黄金时段浪费在转场上。",
        skipTip: decorateSentence(plan.skipTip, "中午最硬的光线时段不值得为纯拍照折返。"),
        peopleNote: "摄影线最重要的是少折返、少临时改线，给光线留足时间。"
      })
    },
    "古建爱好者": {
      tag: "古建看门道",
      profile: "这版会把真正有辨识度的古建放前面，减少商业街和重复感强的内容，让你把时间花在门道上。",
      fitReason: "古建线最怕把时间花在景区外壳上，所以系统会主动把核心建筑顺序排前。",
      stay: "古建线住得近很重要，这样早上能更快进入正题。",
      meal: "古建线午饭别拖太晚，下午才有体力认真看细节。",
      day: (plan) => ({
        morning: decorateSentence(plan.morning, "先抓最有代表性的建筑本体，外围商业和配套可以最后看。"),
        coreStops: decorateSentence(plan.coreStops, "优先看建筑本体、结构和时代差异，别把时间先花在商业街。"),
        skipTip: "可以果断放弃：重复感强的商业拍照区、和主线价值不高的外围点。",
        peopleNote: "古建线最怕顺序排反，先看核心建筑，再看环境和周边。"
      })
    },
    "第一次来山西的小白": {
      tag: "第一次来也稳",
      profile: "这版会更照顾第一次来山西的人，不会一下子塞太多背景知识，而是先把最值得看的、最好吃的、最顺路的排明白。",
      fitReason: "第一次来更适合先建立整体印象，不要一开始就跳进太深的小众线。",
      stay: "第一次来尽量住主商圈或古城边，晚上也不容易迷路。",
      meal: "第一次来先把刀削面、过油肉、平遥牛肉这类代表性内容吃明白。",
      day: (plan) => ({
        why: decorateSentence(plan.why, "第一次来更重要的是先把这座城的代表性内容吃透。"),
        peopleNote: "第一次来别急着追冷门，先把代表性内容看懂更值。"
      })
    }
  };
  return map[appState.peopleType] || {
    tag: appState.peopleType,
    profile: "",
    fitReason: "",
    stay: "",
    meal: "",
    day: (plan) => plan
  };
}

function buildBudgetProfile() {
  const map = {
    "省钱": {
      tag: "省钱版",
      fitReason: "省钱版会优先保顺路和高性价比，不靠频繁打车和高溢价网红店堆体验。",
      stay: "住交通方便但不用最核心的一圈，往往更划算；关键是别为了便宜住得太偏。",
      meal: "吃饭优先 1 顿稳妥正餐 + 1 顿顺路小吃，不做高溢价打卡。",
      day: (plan) => ({
        commute: decorateSentence(plan.commute, "省钱版优先高铁、公交、顺路步行，少做临时折返打车。"),
        budget: "今天的省钱重点是住顺、路顺、吃对，不是把所有体验都压到最低。",
        food: decorateSentence(plan.food, "省钱点法：1 主食 + 1 热菜或 2 个代表小吃就够，不追满桌。")
      })
    },
    "普通": {
      tag: "普通预算",
      fitReason: "普通预算最适合走成熟线，把钱花在住宿区域、交通顺手和一两顿正餐上，体验已经会很稳。",
      stay: "普通预算最值的是住对区域，不是单纯压房价。",
      meal: "普通预算更建议每天保 1 顿舒服正餐，剩下再补小吃。",
      day: () => ({})
    },
    "舒适": {
      tag: "舒适版",
      fitReason: "舒适版会优先把住处、打车和转场做顺，少一点体力损耗，整趟体验会明显更轻松。",
      stay: "舒适版优先住核心片区边、回酒店方便、晚上能轻松收尾的地方。",
      meal: "舒适版每天可以安排 1 顿更完整的正餐，不用每顿都赶。",
      day: (plan) => ({
        commute: decorateSentence(plan.commute, "舒适版更建议关键转场直接打车，不把体力耗在换乘上。"),
        budget: "今天舒适版的花法，是把钱放在省脚、省时、省折腾上。",
        stay: decorateSentence(plan.stay, "如果预算允许，尽量住回酒店和晚饭都顺的那一侧。"),
        food: decorateSentence(plan.food, "舒适版吃饭更适合保一顿坐得下来、不用排太久的正餐。")
      })
    },
    "轻奢": {
      tag: "轻奢版",
      fitReason: "轻奢版不是多堆景点，而是把节奏放松、住得稳、吃得准、夜景和回程都更从容。",
      stay: "轻奢版优先住核心景区边或更有氛围的酒店，省去大量来回折腾。",
      meal: "轻奢版更适合把一顿晚饭做精致一些，少吃多店乱跑。",
      day: (plan) => ({
        commute: decorateSentence(plan.commute, "轻奢版建议关键段直接车接车送，别把体验耗在找车和换乘上。"),
        budget: "今天轻奢版的钱，重点花在更顺的转场、更稳的住处和一顿更有质感的晚饭上。",
        stay: decorateSentence(plan.stay, "如果能住夜景或核心片区边，晚上体验会明显更完整。"),
        food: decorateSentence(plan.food, "轻奢版更适合保一顿环境好、上菜稳、能慢慢坐下来的晋菜晚餐。"),
        evening: plan.evening.includes("返程") ? plan.evening : `${plan.evening} 如果状态好，晚饭可以安排得更讲氛围一些。`
      })
    }
  };
  return map[appState.budget] || map["普通"];
}

function personalizeDailyPlan(plan, routeNodes = []) {
  const audience = buildAudienceProfile();
  const budget = buildBudgetProfile();
  const merged = {
    ...plan,
    ...audience.day(plan, routeNodes)
  };
  return {
    ...merged,
    ...budget.day(merged, routeNodes)
  };
}

function personalizeResult(result) {
  if (!result || result.status !== "ok") return result;

  result = ensureRequestedDailyPlan(result);

  const audience = buildAudienceProfile();
  const budget = buildBudgetProfile();
  const interestNotes = [];
  const transportNotes = [];
  const practicalPack = getCityPracticalPack(appState.destination);

  if (appState.interests.includes("面食美食")) {
    interestNotes.push("你勾了面食美食，系统会把“先吃哪一顿、去哪一片吃”放得更靠前，不会只给景点。");
  }
  if (appState.interests.includes("拍照打卡")) {
    interestNotes.push("你勾了拍照打卡，系统会更看重傍晚、夜景和早晚光线，而不是白天硬塞数量。");
  }
  if (appState.interests.includes("古建寺庙") || appState.interests.includes("黑神话同款古建")) {
    interestNotes.push("你勾了古建方向，所以路线会优先保真正有辨识度的建筑本体，弱化重复商业内容。");
  }
  if (appState.transport === "自驾") {
    transportNotes.push("这次是自驾版思路，所以系统会默认你能接受更灵活的转场，但仍然不会鼓励无意义绕路。");
  } else if (appState.transport === "公共交通") {
    transportNotes.push("这次是公共交通版思路，所以系统会主动保更成熟、更少换乘的内容。");
  } else if (appState.transport === "包车") {
    transportNotes.push("这次是包车版思路，所以远一点的内容会更好成立，但系统仍然会控制同一天别塞过头。");
  }

  const statusNotes = [];
  if (appState.currentStatus.includes("天气不好")) {
    statusNotes.push("你现在是坏天气调整版，系统会优先保室内、半室内和转场更短的内容。");
  }
  if (appState.currentStatus.includes("不想走太远") || appState.currentStatus.includes("中转") || appState.currentStatus.includes("行李")) {
    statusNotes.push("你现在更需要省力顺路版，系统会主动减少跨城、远郊和拖行李不友好的安排。");
  }
  if (appState.currentStatus.includes("多待一天")) {
    statusNotes.push("你现在是加一天版本，新增时间优先用来放慢节奏或补顺路内容，而不是重开一条远线。");
  }

  return {
    ...result,
    title: `${result.title}${audience.tag && !result.title.includes(audience.tag) ? ` · ${audience.tag}` : ""}`,
    profile: uniqueList([result.profile, audience.profile, budget.fitReason]).join(" "),
    tags: uniqueList([audience.tag, budget.tag, ...result.tags]),
    fitReason: uniqueList([result.fitReason[0], audience.fitReason, budget.fitReason, ...interestNotes, ...transportNotes, ...statusNotes, ...result.fitReason.slice(1)]),
    dailyPlan: result.dailyPlan.map((item) => personalizeDailyPlan(item, result.routeNodes || [])),
    stayTips: uniqueList([budget.stay, audience.stay, ...result.stayTips]),
    mealAdvice: uniqueList([budget.meal, audience.meal, ...result.mealAdvice, ...practicalPack.mealAdvice, ...practicalPack.restaurantExamples]),
    spotGuides: uniqueList([...(result.spotGuides || []), ...practicalPack.spotGuides]),
    localWarnings: uniqueList([
      ...result.localWarnings,
      appState.currentStatus.includes("天气不好") ? "坏天气版不要硬追完整户外路线，先保室内文化点、主商圈和热饭。" : "",
      appState.currentStatus.includes("不想走太远") ? "省力版最怕临时加远点，路线短一点反而更容易玩舒服。" : "",
      appState.peopleType === "情侣" ? "情侣线最容易犯的错，是白天塞太满，结果把最有氛围的傍晚和夜景玩没了。" : "",
      appState.peopleType === "一个人" ? "一个人出行别把晚上安排得太散，主商圈附近收尾会更稳。" : "",
      appState.budget === "轻奢" ? "轻奢版最怕钱花在零碎折腾上，而不是花在真正省心的转场和住处上。" : "",
      appState.budget === "省钱" ? "省钱版最怕只盯房价和门票，结果住太偏、打车更多，反而不划算。" : ""
    ]),
    budget: buildBudgetTips()
  };
}

function buildProvinceFaithResult(isFamily) {
  const dailyPlan = [
    createDayPlan({
      day: "Day1",
      title: "太原｜晋祠 + 山西博物院 + 钟楼街",
      keyword: "礼佛线第一天先把山西文化入口立住，不急着直接冲山里",
      commute: "市区内打车最省心",
      intensity: isFamily ? "低" : "中低",
      budget: "第一天的钱主要花在市区顺路交通和一顿稳妥正餐上。",
      morning: "上午先去晋祠，把山西古建和晋文化的入口看明白。",
      lunch: "中午回市区吃一顿热乎正餐，刀削面和过油肉先吃明白。",
      afternoon: "下午补山西博物院或早点休息，不把第一天排太满。",
      evening: "晚上逛钟楼街或柳巷，早点收，为第二天进山留体力。",
      stay: "住柳巷、钟楼街或迎泽区最顺，第二天出发也方便。",
      food: "去哪里吃：柳巷、钟楼街。吃什么：刀削面、过油肉、羊杂割。怎么点：先保一顿正餐。",
      wear: "舒服鞋 + 一件可增减的外套最实用。",
      booking: "第二天如果要上五台山，车和出发时间今晚就定好。",
      why: "礼佛线不是一上来就冲山里，先在太原把文化入口看明白，会让后面看寺庙更有感觉。",
      coreStops: "晋祠先抓圣母殿、鱼沼飞梁和核心古建，不要只在门口拍照。",
      photoTip: "钟楼街夜景和晋祠下午都更出片。",
      skipTip: "可以果断放弃：第一天再临时外挂平遥或远郊点。",
      peopleNote: isFamily ? "礼佛线带长辈时，第一天越稳，后面越舒服。" : "第一天重点是收状态，不是数量。",
      reminder: "别让第一天的暴走拖坏第二天进山。",
      badWeather: "坏天气就保博物馆和钟楼街，晋祠缩短停留。",
      localTip: "真正会排礼佛线的人，第一天一定先稳住，再进五台山。"
    }),
    createDayPlan({
      day: "Day2",
      title: "太原 → 五台山｜台怀镇主寺一线",
      keyword: "进山日只保主寺主线，不扫庙",
      commute: "包车、自驾或成熟交通接驳更稳，今天不适合晚出发",
      intensity: isFamily ? "低" : "中",
      budget: "今天的钱优先花在顺路进山、住得近和一顿热饭上。",
      morning: "上午早点出发进五台山，先把显通寺、塔院寺这一线立住。",
      lunch: "中午在台怀镇顺路吃热饭，不空着肚子走山路。",
      afternoon: "下午继续主寺一线，只保最值的核心内容，不跳很多分散小庙。",
      evening: "晚上住台怀镇，早点收，不拖夜路。",
      stay: "台怀镇住一晚最值，礼佛线不要做成当天来回。",
      food: "去哪里吃：台怀镇顺路馆子。吃什么：热汤面、家常热菜。怎么点：热乎、稳妥、别太晚。",
      wear: "防风外套、长裤、防滑鞋都要带，山里体感明显更冷。",
      booking: "进山交通和主寺开放时间提前看，不要临时决定。",
      why: "五台山最怕当天来回硬赶，住一晚才是真正舒服又有礼佛感的排法。",
      coreStops: "今天只保主寺一线，不扫庙、不追数量。",
      photoTip: "山里早晚光线和雾气更有氛围，中午不值得折返拍照。",
      skipTip: "可以果断放弃：同一天再加雁门关或忻州古城。",
      peopleNote: "礼佛线最值的不是看多少，而是走得慢、住得近。",
      reminder: "山里温差和风感都更强。",
      badWeather: "坏天气就压回台怀镇主寺线，不做远距离山路。",
      localTip: "懂五台山的人，一定会把第二天留给台怀镇主线。"
    }),
    createDayPlan({
      day: "Day3",
      title: "五台山｜慢补主寺 + 礼佛节奏日",
      keyword: "多一天不加数量，只把礼佛节奏做完整",
      commute: "围绕台怀镇顺路安排，不重开远线",
      intensity: "低",
      budget: "这一天的钱花在住得稳、吃得热、少折腾上更值。",
      morning: "上午补一个最想认真看的主寺或礼佛段，留时间慢慢看。",
      lunch: "中午继续在台怀镇顺路吃热饭，不赶路不折返。",
      afternoon: "下午留给慢补、休息或再走一段台怀镇主线，不另外开地图。",
      evening: "晚上早点回酒店，第二天转场去大同。",
      stay: "继续住台怀镇，不换酒店最稳。",
      food: "去哪里吃：台怀镇。吃什么：热汤面、热菜。怎么点：简单、热乎、别太晚。",
      wear: "继续按山里保暖标准走。",
      booking: "今天重点是按节奏走，不是抢更多内容。",
      why: "礼佛线多出来的一天要拿来走慢，而不是拿来多刷几个寺。",
      coreStops: "只保一个最想深看的主寺或礼佛段。",
      photoTip: "晨间和傍晚更适合拍氛围，不用为了照片来回折返。",
      skipTip: "可以果断放弃：临时加边塞线、古城线。",
      peopleNote: "这一整天的价值就是把礼佛线玩顺。",
      reminder: "别把慢补日又排成赶场日。",
      badWeather: "坏天气就继续压在台怀镇核心段。",
      localTip: "真正懂礼佛线的人，会把第三天留给慢。"
    }),
    createDayPlan({
      day: "Day4",
      title: "五台山 → 大同｜古城夜景收尾",
      keyword: "转场日主动减内容，给大同主线留体力",
      commute: "今天是进出山 + 跨城转场，不额外挂远线",
      intensity: "中",
      budget: "今天的钱主要花在顺路转场和住对大同古城边。",
      morning: "上午从五台山下山去大同，不再补新的山里内容。",
      lunch: "午饭在路上或到大同后先吃一顿稳妥正餐。",
      afternoon: "下午到大同先入住，低强度看古城周边。",
      evening: "晚上看大同古城夜景，早点收。",
      stay: "住大同古城边最顺，晚饭和第二天出发都方便。",
      food: "去哪里吃：鼓楼、华严寺周边。吃什么：烧麦、刀削面、铜火锅。怎么点：先保一顿完整正餐。",
      wear: "大同夜里风更硬，外套要带上。",
      booking: "今天不额外排预约型景点。",
      why: "五台山转大同这天越克制，第二天的石窟古城线越舒服。",
      coreStops: "今天不是景区主攻日，重在顺利转场和收状态。",
      photoTip: "古城夜景顺手留就够。",
      skipTip: "可以果断放弃：转场日再加悬空寺、应县木塔。",
      peopleNote: "今天的重点是稳，不是补数量。",
      reminder: "别把转场日误判成还能完整看很多点的一天。",
      badWeather: "坏天气就缩短夜景停留，直接回住处收口。",
      localTip: "真正会排这条线的人，转场日一定主动减内容。"
    }),
    createDayPlan({
      day: "Day5",
      title: "大同｜云冈石窟 + 华严寺 / 善化寺",
      keyword: "把云冈和辽金古建这条大同主线看明白",
      commute: "云冈上午去最顺，下午回古城接寺庙最稳",
      intensity: isFamily ? "中低" : "中高",
      budget: "今天的钱主要花在景区交通、门票和晚饭上。",
      morning: "上午先去云冈石窟，先抓核心窟和大佛，不追求全走完。",
      lunch: "中午回城吃烧麦、刀削面或一顿稳妥热菜。",
      afternoon: "下午补华严寺，古建方向状态好再看善化寺。",
      evening: "晚上回古城附近吃饭休息，不再排长夜游。",
      stay: "继续住古城边，不换酒店。",
      food: "去哪里吃：古城鼓楼、华严寺周边。吃什么：烧麦、刀削面、铜火锅。怎么点：保一顿完整正餐。",
      wear: "好走的鞋 + 防风外套最重要。",
      booking: "云冈放上午最值，寺庙注意闭馆时间。",
      why: "大同这天要把石窟和辽金古建主线完整看下来，不要临时被远线打乱。",
      coreStops: "云冈先看核心窟和大佛，华严寺重点看主殿气质和结构。",
      photoTip: "云冈上午更稳，大同古城傍晚更出片。",
      skipTip: "可以果断放弃：同一天再临时加悬空寺、应县木塔。",
      peopleNote: "大同真正值的是主线，不是点位数量。",
      reminder: "云冈比很多人想象中更耗体力。",
      badWeather: "坏天气就把重点压回古城寺庙线。",
      localTip: "懂大同的人，一定会给云冈留完整半天到大半天。"
    })
  ];

  return personalizeResult({
    status: "ok",
    destination: "山西全省",
    title: `山西 ${appState.days} 礼佛 + 古建主线`,
    profile: "这次不是最稳的经典太原 + 平遥 + 大同，而是更符合你当前偏好的礼佛古建版：先太原立入口，再五台山慢游，最后用大同把石窟和辽金古建收住。",
    routeNodes: ["太原", "五台山", "大同"],
    tags: ["礼佛", "古建", appState.days],
    fitReason: [
      "你这次的选择明显更偏礼佛和古建，所以系统优先命中五台山 + 大同这条主线。",
      "这条线比把平遥、五台山、大同硬塞在一起更可行，也更符合节奏。",
      isFamily ? "因为你这次偏亲子 / 长辈方向，系统已经主动把礼佛线做慢、做稳。" : "这条线的重点是礼佛节奏和古建含量，不是景点数量。"
    ],
    dailyPlan,
    avoid: ["这次不建议再硬塞平遥。", "这次不建议把五台山、雁门关和悬空寺做成连续赶场线。"],
    traffic: ["太原进山、五台山转大同都要早出发。", "五台山更适合自驾、包车或成熟交通接驳，不建议临时拼凑。"],
    stayTips: ["太原住柳巷、钟楼街最顺。", "五台山建议住台怀镇。", "大同建议住古城边。"],
    mealAdvice: ["礼佛线先保热饭，不要一路吃散。", "大同和太原更适合保一顿像样正餐。"],
    weather: ["五台山和大同方向体感都更冷。", "山里坏天气时要主动减内容。"],
    clothing: ["防风外套、长裤、防滑鞋都要带。", "长辈线更要把保暖放前面。"],
    spotGuides: ["五台山重点是台怀镇主寺一线的节奏。", "云冈石窟重点是造像差异，不是只拍大佛。"],
    localWarnings: ["礼佛线最怕赶。", "转场日最怕觉得还能多补一个远点。"],
    budget: buildBudgetTips(),
    feasibility: buildFeasibility(["太原", "五台山", "大同"]),
    adjustButtons: ["我不想走太远", "今天下雨了", "想改成经典版", "只保礼佛线"]
  });
}

function buildProvinceRiverResult(isFamily) {
  const dailyPlan = [
    createDayPlan({
      day: "Day1",
      title: "临汾｜广胜寺 / 洪洞主线 + 主商圈收口",
      keyword: "晋南黄河线第一天先把人文主线立住",
      commute: "临汾市内顺路打车最稳",
      intensity: isFamily ? "低" : "中低",
      budget: "今天的钱主要花在顺路交通和一顿稳妥正餐上。",
      morning: "上午先看广胜寺或洪洞大槐树，先把晋南人文线立起来。",
      lunch: "中午在主商圈吃一顿热饭，不把正餐让给零散小吃。",
      afternoon: "下午补另一个顺路人文点或早点回酒店休息。",
      evening: "晚上在临汾主商圈收口，不拖太晚。",
      stay: "住临汾主商圈或第二天出发顺的区域最稳。",
      food: "去哪里吃：临汾主商圈。吃什么：热汤面、晋南热菜。怎么点：热乎、稳妥、别吃散。",
      wear: "舒服鞋 + 一件外套最实用。",
      booking: "第二天要走黄河线，今晚先把车和出发时间定好。",
      why: "黄河线第一天先做人文入口，比一上来就冲壶口更顺，也更能给后面留体力。",
      coreStops: "今天只保一条临汾人文主线，不乱开黄河远线。",
      photoTip: "傍晚主商圈顺手拍就够，今天不是主拍照日。",
      skipTip: "可以果断放弃：第一天临时补壶口。",
      peopleNote: "黄河线真正累人的通常不是景点，而是车程。",
      reminder: "第一天越稳，第二天黄河线越舒服。",
      badWeather: "坏天气就把第一天压回人文和主商圈。",
      localTip: "会排晋南线的人，第一天一定先把临汾主线立住。"
    }),
    createDayPlan({
      day: "Day2",
      title: "临汾 → 壶口瀑布｜黄河主线整天版",
      keyword: "壶口值得单独当一天，不顺手拼别的大线",
      commute: "黄河线更适合自驾或包车整天安排",
      intensity: isFamily ? "中低" : "中",
      budget: "今天的钱主要花在黄河线车程、门票和顺路热饭上。",
      morning: "上午早点出发去壶口瀑布，把最有代表性的黄河线留整块时间。",
      lunch: "中午顺路吃热饭，不空着肚子看瀑布和观景平台。",
      afternoon: "下午继续壶口主线或黄河视角段，不再加别的远线。",
      evening: "晚上回临汾或顺路住宿点收口。",
      stay: "如果第二天还在晋南方向，住回主商圈或顺路区域最稳。",
      food: "去哪里吃：黄河线顺路馆子。吃什么：热汤面、家常热菜。怎么点：热乎、简单、别拖太晚。",
      wear: "外套、防滑鞋都要带，黄河边风感强，水汽重。",
      booking: "今天重点是反推车程，别临时再补第二条远线。",
      why: "壶口这种内容只要你真的想看，就该单独当一天，不要和人文古建乱拼。",
      coreStops: "今天只保黄河主线，把观景和体感看完整。",
      photoTip: "上午和下午偏晚都比正午更稳，别为拍照反复折返很多平台。",
      skipTip: "可以果断放弃：同天再硬塞广胜寺、运城古建。",
      peopleNote: "黄河线真正决定体验的，是车程和节奏，不是多看一个点。",
      reminder: "黄河线最怕把顺路的错觉当成真的近。",
      badWeather: "坏天气就主动缩短户外停留，只保最值观景段。",
      localTip: "懂黄河线的人，会给壶口一整天。"
    }),
    createDayPlan({
      day: "Day3",
      title: "临汾 → 运城｜解州关帝庙 / 永乐宫主线",
      keyword: "晋南古建和黄河线分天走，才真落地",
      commute: "沿晋南主线转运城，不把古建和黄河混同一天",
      intensity: "中",
      budget: "今天的钱主要花在转场、门票和一顿稳妥正餐上。",
      morning: "上午从临汾转运城，先保一个真正值的古建主点。",
      lunch: "午饭在运城主商圈或顺路馆子吃热饭。",
      afternoon: "下午只看关帝庙或永乐宫其中一个主角，不为了完成度双塞。",
      evening: "晚上回运城主商圈收口。",
      stay: "住运城主商圈最稳，第二天怎么走都顺。",
      food: "去哪里吃：运城主商圈。吃什么：晋南热菜、面食。怎么点：先保一顿像样正餐。",
      wear: "舒服鞋 + 外套最实用。",
      booking: "古建点位提前看闭馆时间，不要卡太晚。",
      why: "晋南最怕把黄河和古建混在同一天，这样分天走才是真的舒服。",
      coreStops: "今天只保一个最值古建主角。",
      photoTip: "古建点位更适合上午或下午柔光，别让中午暴晒拖坏节奏。",
      skipTip: "可以果断放弃：同天下午再开盐湖或鹳雀楼远线。",
      peopleNote: "今天的重点是把古建主线看稳，不是追数量。",
      reminder: "关帝庙、永乐宫、盐湖不是都能顺手一起去。",
      badWeather: "坏天气时优先永乐宫、关帝庙这类人文线。",
      localTip: "真正会排运城的人，一天只保一个大主角。"
    }),
    createDayPlan({
      day: "Day4",
      title: "运城｜永乐宫 / 关帝庙补圆 + 老城慢收",
      keyword: "把晋南古建线看完整，比盲补景点更值",
      commute: "围绕运城主商圈和古建主线顺路安排",
      intensity: isFamily ? "低" : "中低",
      budget: "今天的钱优先花在顺路交通和一顿舒服正餐上。",
      morning: "上午补昨天没保的那个晋南古建主角，或者把最想看的一个深看。",
      lunch: "中午继续在运城主商圈顺路吃热饭。",
      afternoon: "下午回老城、河边或主商圈慢慢收，不再开新大线。",
      evening: "晚上吃一顿舒服晚饭，早点回住处。",
      stay: "继续住运城主商圈，不换酒店。",
      food: "去哪里吃：运城主商圈、老城顺路馆子。吃什么：晋南正餐、面食。怎么点：一顿正餐 + 一样特色即可。",
      wear: "继续穿舒服鞋。",
      booking: "今天重点是补圆主线，不是追新的预约难点。",
      why: "晋南线多出来的一天，要拿来把主线补圆，而不是看起来还有时间就乱开远线。",
      coreStops: "今天只补一个真正最值的晋南主点。",
      photoTip: "老城和古建点位早晚更舒服，不必为了中午光线折返。",
      skipTip: "可以果断放弃：盐湖、鹳雀楼、普救寺全部一起补。",
      peopleNote: "黄河 + 古建这条线，第四天越克制越完整。",
      reminder: "别把今天重新玩成赶场日。",
      badWeather: "坏天气就压回主商圈、古建和室内人文线。",
      localTip: "像当地人会给你排的，第四天一定是主线补圆日。"
    }),
    createDayPlan({
      day: "Day5",
      title: "运城｜盐湖 / 轻风景补充 + 返程前收口",
      keyword: "最后一个整天只保一个风景主角",
      commute: "盐湖类轻风景线顺路安排，不与更多远线混排",
      intensity: "低",
      budget: "今天的钱应该花在顺路交通和最后一顿舒服饭上。",
      morning: "上午只保一个风景主角，比如盐湖或河边视角，不再加第二条远线。",
      lunch: "午饭继续顺路热饭，不把返程日前的体力吃散。",
      afternoon: "下午按返程节奏收口，不外接新线。",
      evening: "晚上准备返程或在主商圈轻松收尾。",
      stay: "通常不再换酒店。",
      food: "去哪里吃：主商圈顺路馆子。吃什么：热菜主食 + 最后一口地方味。怎么点：舒服、稳、别太晚。",
      wear: "继续按风景线准备外套和舒服鞋。",
      booking: "重点反推返程和退房时间。",
      why: "最后一个整天只保一个风景主角，才不会把整条晋南线又拖散。",
      coreStops: "今天只保一个风景主角。",
      photoTip: "盐湖和河边更适合早晚时段，不为拍照多绕。",
      skipTip: "可以果断放弃：最后一天再开第二条风景或古建远线。",
      peopleNote: "最后一个整天越稳，返程越不狼狈。",
      reminder: "别让最后一天变成补漏焦虑日。",
      badWeather: "天气不好就直接取消风景线，留在主商圈收尾。",
      localTip: "懂晋南的人，最后一天一定只保一个顺路风景主角。"
    })
  ];

  return personalizeResult({
    status: "ok",
    destination: "山西全省",
    title: `山西 ${appState.days} 黄河 + 晋南主线`,
    profile: "这次不是经典太原 + 平遥 + 大同，而是更符合你当前偏好的黄河 / 晋南版：临汾立入口，壶口单独成天，运城古建和盐湖分天走，整条线更顺、更可执行。",
    routeNodes: ["临汾", "壶口瀑布", "运城"],
    tags: ["黄河", "晋南", appState.days],
    fitReason: [
      "你这次更偏黄河风光 / 自驾包车方向，所以系统优先命中临汾 + 壶口 + 运城这条线。",
      "这条线比把大同、平遥、壶口混在一起更落地，也更符合车程现实。",
      isFamily ? "因为你这次偏轻松方向，系统已经主动把黄河线和古建线分天处理。" : "黄河线最值的是分天走，不是一路赶。"
    ],
    dailyPlan,
    avoid: ["这次不建议再混进大同或平遥。", "这次不建议同天黄河 + 运城古建双塞。"],
    traffic: ["壶口和晋南线更适合自驾或包车。", "这条线最怕低估车程。"],
    stayTips: ["临汾住主商圈最稳。", "运城住主商圈最顺。"],
    mealAdvice: ["黄河线先保热饭，不要一路吃散。", "晋南古建线更适合一顿完整正餐。"],
    weather: ["黄河边、盐湖边风感强。", "坏天气时主动缩短风景线。"],
    clothing: ["舒服鞋、外套都要带。", "风景线不要只顾拍照穿搭。"],
    spotGuides: ["壶口值得单独成天。", "关帝庙、永乐宫更适合分开深看。"],
    localWarnings: ["黄河线最怕车程低估。", "晋南线最怕风景、人文、古建混成赶场。"],
    budget: buildBudgetTips(),
    feasibility: buildFeasibility(["临汾", "壶口瀑布", "运城"]),
    adjustButtons: ["我不想走太远", "今天下雨了", "想改成经典版", "只保黄河线"]
  });
}

function buildProvinceResult() {
  const isFamily = ["亲子", "父母长辈"].includes(appState.peopleType) || appState.currentStatus.includes("老人孩子");
  const shortTrip = ["3天2晚", "4天3晚"].includes(appState.days);
  const longTrip = ["5天4晚", "6天5晚", "7天以上"].includes(appState.days);
  const faithMode = appState.interests.includes("五台山礼佛");
  const riverMode = appState.interests.includes("黄河风光") && ["自驾", "包车"].includes(appState.transport);

  if (!longTrip && !shortTrip) {
    return createRejectedResult(
      "这次不建议按山西全省来排",
      "你现在选的天数更适合单城市或者两城短线。如果硬按全省来排，实际大部分时间都会消耗在转场上。",
      ["太原半日游", "平遥1日游", "大同2日游"]
    );
  }

  if (longTrip && faithMode) {
    return buildProvinceFaithResult(isFamily);
  }

  if (longTrip && riverMode) {
    return buildProvinceRiverResult(isFamily);
  }

  const title = isFamily
    ? `山西 ${appState.days} 轻松版体验线`
    : shortTrip
      ? `山西 ${appState.days} 短线初体验`
      : `山西 ${appState.days} 经典初体验`;

  const routeNodes = shortTrip ? ["太原", "平遥"] : ["太原", "平遥", "大同"];
  const dailyPlan = [];

  if (shortTrip) {
    dailyPlan.push(
      createDayPlan({
        day: "Day1",
        title: "太原｜晋祠 + 钟楼街晚餐",
        keyword: "先把山西的人文入口看明白",
        commute: "市区内打车最省心",
        intensity: isFamily ? "低" : "中低",
        budget: "门票 + 打车 + 正餐，整体可控",
        morning: "上午先去晋祠，优先看圣母殿、鱼沼飞梁、古树名泉。",
        lunch: "中午回市区吃一顿热乎正餐，优先刀削面 + 过油肉。",
        afternoon: "下午根据体力决定要不要补山西博物院；带老人孩子时建议回酒店休息。",
        evening: "晚上逛钟楼街或柳巷，适合把第一顿山西味道吃明白。",
        stay: "住柳巷、钟楼街或迎泽区最顺。",
        food: "去哪里吃：柳巷、钟楼街。吃什么：刀削面、过油肉、羊杂割。怎么点：先一顿正餐，不要直接小吃拼盘。",
        wear: "穿什么：舒服好走的鞋 + 一件薄外套。",
        booking: "预约提醒：如果想补山西博物院，先看预约情况。",
        why: "为什么这样排：太原最适合先立住人文主线，不适合第一天就满城乱跑。",
        coreStops: "景区内部重点：晋祠先看核心古建，再慢慢补泉水和古树。",
        photoTip: "什么时候拍更好：晋祠下午光线更柔和，钟楼街适合夜景。",
        skipTip: "哪些可以放弃：第一天不要再临时外挂远点。",
        peopleNote: isFamily ? "这一天的关键是少折返、少暴走。" : "这一天的关键是把节奏收稳，不要急着打卡数量。",
        reminder: "注意什么：晋祠比很多人想象中更费脚，别穿纯拍照鞋。",
        badWeather: "坏天气替代：把晋祠换成山西博物院，晚上保留钟楼街。",
        localTip: "当地人会怎么排：第一天一定先收状态，不会贪多。"
      }),
      createDayPlan({
        day: "Day2",
        title: "太原 → 平遥｜平遥古城主线 + 夜景",
        keyword: "平遥值不值得住一晚？值得",
        commute: "太原到平遥高铁最稳，进城后先入住再逛",
        intensity: isFamily ? "中低" : "中",
        budget: "今天住宿位置会很影响体验",
        morning: "上午从太原去平遥，尽量中午前后到。",
        lunch: "午饭先在平遥古城边缘解决，平遥牛肉适合尝鲜，不要拿它顶一顿正餐。",
        afternoon: "下午主线按城墙、日升昌、县衙来排，先看懂平遥为什么重要。",
        evening: "晚上留给古城夜景，住一晚比当天来回值很多。",
        stay: "拖箱党适合住古城边缘，想要氛围可以住城内但不要住太深。",
        food: "去哪里吃：南大街、衙门街。吃什么：平遥牛肉、碗托、栲栳栳。怎么点：热菜 + 主食一定要补。",
        wear: "穿什么：轻便好走的鞋，石板路比看起来费脚。",
        booking: "预约提醒：核心点位看开放时间，傍晚别把城墙卡太晚。",
        why: "为什么这样排：平遥真正有价值的是完整古城系统，不是商业街。",
        coreStops: "景区内部重点：城墙看格局，票号看商业逻辑，县衙看古代城市运行方式。",
        photoTip: "什么时候拍更好：傍晚到入夜最出片。",
        skipTip: "哪些可以放弃：不必把每条巷子都走完。",
        peopleNote: isFamily ? "住得近比住得好看更重要。" : "别把大部分时间都花在拍照店和商业街上。",
        reminder: "注意什么：古城里走多了会很累，尤其带老人孩子时。",
        badWeather: "坏天气替代：保留票号、县衙等室内占比更高的内容。",
        localTip: "当地人会怎么排：平遥最好留夜景和清晨，不会只做白天快闪。"
      })
    );

    if (appState.days === "4天3晚") {
      dailyPlan.push(
        createDayPlan({
          day: "Day3",
          title: "平遥 → 太原｜补一个顺路点后返程",
          keyword: "最后一天只做顺路补充，不乱加",
          commute: "高铁回太原最稳",
          intensity: "低",
          budget: "返程为主",
          morning: "上午回太原，想补内容时只补一个顺路点，比如山西博物院。",
          lunch: "午饭回太原吃面，别为了吃特意绕远。",
          afternoon: "按返程时间收尾，不再外接远点。",
          evening: "返程。",
          stay: "最后一天通常不再换酒店。",
          food: "去哪里吃：太原南站周边或市区顺路面馆。",
          wear: "穿什么：舒服好走就够。",
          booking: "预约提醒：返程票优先。",
          why: "为什么这样排：短线最怕最后一天又塞两个点，把整趟节奏打乱。",
          coreStops: "景区内部重点：今天以收尾为主，不追完成度。",
          photoTip: "什么时候拍更好：今天不是重点拍照日。",
          skipTip: "哪些可以放弃：所有不顺路的临时加项。",
          peopleNote: "最后一天关键是留机动，不是补数量。",
          reminder: "注意什么：返程时间一定反推。",
          badWeather: "坏天气替代：直接减少补点。",
          localTip: "当地人会怎么排：最后一天一定留弹性。"
        })
      );
    }
  } else {
    dailyPlan.push(
      createDayPlan({
        day: "Day1",
        title: "太原｜晋祠 + 钟楼街",
        keyword: "先看代表性，再把第一顿山西味吃明白",
        commute: "市区内打车最省心",
        intensity: "中低",
        budget: "整体可控",
        morning: "上午先去晋祠，重点看圣母殿、鱼沼飞梁、古树名泉。",
        lunch: "中午回市区吃刀削面和过油肉，第一顿不建议只靠小吃。",
        afternoon: "下午看体力补山西博物院或回酒店休息。",
        evening: "晚上逛钟楼街和柳巷。",
        stay: "住柳巷、钟楼街、迎泽区都顺。",
        food: "去哪里吃：柳巷、钟楼街。吃什么：刀削面、过油肉、羊杂割。",
        wear: "穿什么：舒服好走的鞋 + 一件薄外套。",
        booking: "预约提醒：山西博物院先看预约。",
        why: "为什么这样排：太原的价值是先立住山西人文入口，不是景点数量。",
        coreStops: "景区内部重点：晋祠先抓核心古建，别只在门口拍照。",
        photoTip: "什么时候拍更好：钟楼街夜景比白天更有氛围。",
        skipTip: "哪些可以放弃：第一天不要外接远线。",
        peopleNote: isFamily ? "带老人孩子时下午更建议休息。" : "第一天重点是收状态。",
        reminder: "注意什么：晋祠实际步行比看起来多。",
        badWeather: "坏天气替代：改山西博物院。",
        localTip: "当地人会怎么排：第一天绝不会满城折返。"
      }),
      createDayPlan({
        day: "Day2",
        title: "太原 → 平遥｜古城主线 + 夜景",
        keyword: "平遥建议住一晚",
        commute: "高铁最稳",
        intensity: "中",
        budget: "住宿位置影响很大",
        morning: "上午去平遥，尽量中午前后到。",
        lunch: "午饭先补正餐，再进古城主线。",
        afternoon: "按城墙、日升昌、县衙主线走。",
        evening: "晚上看古城夜景，住一晚更值。",
        stay: "古城边缘最兼顾方便和氛围。",
        food: "去哪里吃：南大街、衙门街。吃什么：平遥牛肉、碗托、栲栳栳。",
        wear: "穿什么：轻便好走的鞋。",
        booking: "预约提醒：看核心点位开放时间。",
        why: "为什么这样排：平遥最值的不是商业街，是完整古城系统。",
        coreStops: "景区内部重点：城墙、票号、县衙先看懂。",
        photoTip: "什么时候拍更好：傍晚到入夜。",
        skipTip: "哪些可以放弃：重复感强的古风拍照店。",
        peopleNote: "住得近比住得花哨更重要。",
        reminder: "注意什么：石板路拖箱和长时间走路都会累。",
        badWeather: "坏天气替代：加强室内点位比例。",
        localTip: "当地人会怎么排：平遥一定留夜景，不会只白天快闪。"
      }),
      createDayPlan({
        day: "Day3",
        title: "平遥 → 大同｜今天以转场为主，晚上看古城夜景",
        keyword: "远转场这天最怕再贪景点",
        commute: "今天本身就是大转场",
        intensity: "中",
        budget: "给交通留余量最重要",
        morning: "尽量早一点离开平遥，不外挂乔家大院之类侧线。",
        lunch: "中午路上简餐或到大同后先吃一顿稳妥正餐。",
        afternoon: "到大同后先入住，再低强度逛古城周边。",
        evening: "晚上看大同古城夜景，早点收。",
        stay: "住古城边最省心。",
        food: "去哪里吃：鼓楼、华严寺周边。吃什么：烧麦、刀削面、羊杂。",
        wear: "穿什么：晚上防风外套要带上。",
        booking: "预约提醒：今天不额外排预约型景点。",
        why: "为什么这样排：平遥到大同跨度大，今天越贪越会拖坏明天。",
        coreStops: "景区内部重点：今天不是景区主攻日，重在收状态。",
        photoTip: "什么时候拍更好：古城夜景够了。",
        skipTip: "哪些可以放弃：所有临时加塞的远点。",
        peopleNote: "转场日优先保证吃饭和休息。",
        reminder: "注意什么：别把今天想成还能完整看两个大点的一天。",
        badWeather: "坏天气替代：直接缩短夜景停留。",
        localTip: "当地人会怎么排：这种远转场日一定会主动减内容。"
      }),
      createDayPlan({
        day: "Day4",
        title: "大同｜云冈石窟 + 华严寺 / 善化寺",
        keyword: "这是整条线内容密度最高的一天",
        commute: "云冈上午去最合适",
        intensity: "中高",
        budget: "景区日，交通和门票占比更高",
        morning: "上午先去云冈石窟，先抓核心窟和大佛，不追求全走完。",
        lunch: "中午回城吃一顿正餐，不要拖太晚。",
        afternoon: "下午优先华严寺，古建爱好者再补善化寺。",
        evening: "晚上回古城附近吃饭休息，不再安排长夜游。",
        stay: "继续住古城边，不换酒店。",
        food: "去哪里吃：古城鼓楼、华严寺周边。吃什么：浑源凉粉搭配刀削面或烧麦。",
        wear: "穿什么：好走的鞋 + 防风外套。",
        booking: "预约提醒：云冈尽量放上午，寺庙注意闭馆时间。",
        why: "为什么这样排：云冈适合上午，下午回城接寺庙，路线最顺。",
        coreStops: "景区内部重点：云冈先看最有代表性的核心窟和大佛。",
        photoTip: "什么时候拍更好：云冈上午更稳，古城傍晚更出片。",
        skipTip: "哪些可以放弃：云冈外围重复感较强的长距离补走。",
        peopleNote: "古建爱好者把下午重点留给华严寺。",
        reminder: "注意什么：云冈很大，别把每个窟都当成必须看完。",
        badWeather: "坏天气替代：缩短室外停留，补博物馆或寺庙室内部分。",
        localTip: "当地人会怎么排：大同不是追数量，而是看差异。"
      }),
      createDayPlan({
        day: "Day5",
        title: "悬空寺 / 应县木塔二选一 + 返程",
        keyword: "最后一天一定留机动，不要双塞",
        commute: "非自驾更建议包车或直接放弃远线",
        intensity: "中",
        budget: "是否包车会明显影响今天体验",
        morning: "返程晚的话上午二选一去悬空寺或应县木塔。",
        lunch: "路上简单解决，关键是给返程留时间。",
        afternoon: "看完就收，不再加别的点。",
        evening: "返程。",
        stay: "通常不再换酒店。",
        food: "去哪里吃：顺路或车站附近。返程日稳定和准点比打卡更重要。",
        wear: "穿什么：今天如果走悬空寺，防滑鞋更重要。",
        booking: "预约提醒：热门点位提前看是否限流，返程时间一定反推。",
        why: "为什么这样排：最后一天最怕既想补远线又想赶交通。",
        coreStops: "景区内部重点：二选一看明白，比两边都沾一点强很多。",
        photoTip: "什么时候拍更好：今天不是主拍照日，重在顺利收尾。",
        skipTip: "哪些可以放弃：所有会压缩返程时间的加项。",
        peopleNote: "今天的核心是留机动，不是追完整度。",
        reminder: "注意什么：同一天硬塞悬空寺和应县木塔会很赶。",
        badWeather: "坏天气替代：直接取消远线，留在大同市区收尾。",
        localTip: "当地人会怎么排：最后一天一定先保返程。"
      })
    );
  }

  return personalizeResult({
    status: "ok",
    destination: appState.destination,
    title,
    profile: isFamily
      ? "你这次更适合一条强度被主动压低的山西体验线。重点不是多看，而是把太原、平遥这类成熟内容排顺，尽量少折返、少换酒店。"
      : shortTrip
        ? "你这次更适合做山西短线初体验，优先保太原和平遥，不硬塞过远内容，整体会更落地。"
        : "这次适合走太原 + 平遥 + 大同的成熟经典线。它不是把最远最散的点全拼上，而是把第一次来最值得看的古建、古城、石窟和面食体验串成一条相对顺的路线。",
    routeNodes,
    tags: isFamily ? ["轻松版", "少折返", appState.days] : ["第一次来", "古建", "美食", appState.days],
    fitReason: [
      shortTrip
        ? "你选的是短天数，先收成 2 城体验会比硬拉大同、五台山更舒服。"
        : "你这次的天数足够支撑 3 城经典线，再多反而容易每天都在赶路。",
      appState.transport === "高铁 + 打车"
        ? "高铁 + 打车很适合这条成熟线，不需要靠大量包车才能成立。"
        : `你这次主交通是${appState.transport}，系统已经按更容易落地的节奏在收路线。`,
      isFamily
        ? "因为你是亲子 / 长辈方向，系统已经自动降低了每天的内容密度。"
        : "第一次来先建立完整印象，比一上来深挖小众古建更划算。"
    ],
    dailyPlan,
    avoid: shortTrip
      ? [
          "这次不建议硬塞大同，短线里最怕看起来都能去，最后全程都在转场。",
          "这次不建议加五台山，礼佛线更适合单独留 1 到 2 天。"
        ]
      : [
          "这次不建议硬塞五台山。五台山更适合单独留 1 到 2 天。",
          "这次不建议加壶口瀑布。它更适合晋南线或黄河自驾线。",
          "这次不建议一上来跑晋东南小众古建，第一次来先立住经典线更值。"
        ],
    traffic: shortTrip
      ? [
          "太原 → 平遥：高铁成熟，公共交通友好度高。",
          "短线里最重要的是少折返、少拖行李。"
        ]
      : [
          "太原 → 平遥：高铁成熟，公共交通友好度高。",
          "平遥 → 大同：跨度较大，是这条线里最要提前留时间的一段。",
          "大同 → 悬空寺 / 应县木塔：更适合自驾或包车二选一。"
        ],
    stayTips: shortTrip
      ? [
          "太原住柳巷、钟楼街或迎泽区最省心。",
          "平遥如果能住一晚，体验会比当天来回好很多。"
        ]
      : [
          "太原住柳巷、钟楼街或迎泽区最顺。",
          "平遥建议住一晚，夜景和清晨都重要。",
          "大同建议住古城边，晚饭、夜景、第二天出发都方便。"
        ],
    mealAdvice: shortTrip
      ? [
          "太原先吃一顿热乎正餐，建立第一口山西印象。",
          "平遥牛肉适合尝鲜，不适合拿来顶一顿完整正餐。"
        ]
      : [
          "太原先吃刀削面、过油肉、羊杂割，不要一开始就小吃拼盘。",
          "平遥午饭记得补热菜和主食，不然晚上体力会掉得快。",
          "大同的浑源凉粉适合搭配，不建议单独顶正餐。"
        ],
    weather: [
      "秋冬去大同和忻州方向，体感会比太原明显更冷。",
      "夏天古城暴走很耗人，建议上午景点、下午缓一缓、晚上再逛。"
    ],
    clothing: [
      "基础装备：舒服好走的鞋、薄外套、充电宝、水杯、纸巾、常用药。",
      "拍照打卡建议穿浅驼、米白、深红这类颜色，在古城和寺庙更出片。"
    ],
    spotGuides: [
      "晋祠不是普通公园，而是理解山西古建和晋文化的入口。",
      "平遥重点不是商业街，而是城墙、票号、县衙构成的完整古城系统。",
      "云冈石窟不要只拍大佛，要看造像风格的变化。"
    ],
    localWarnings: [
      "山西最怕的不是景点少，而是跨城和古城步行被低估。",
      "很多人第一次来不舒服，不是因为内容不够，而是每天排太满。"
    ],
    budget: buildBudgetTips(),
    feasibility: buildFeasibility(routeNodes),
    adjustButtons: ["我不想走太远", "今天下雨了", "我想多吃一点", "想多留一个城市一晚"]
  });
}

function buildChangzhiResult() {
  const longStay = ["2天1晚", "3天2晚", "4天3晚"].includes(appState.days);
  const easyMode = ["亲子", "父母长辈"].includes(appState.peopleType) || appState.currentStatus.includes("老人孩子");
  const rainyMode = appState.currentStatus.includes("天气不好");
  const transitMode = appState.currentStatus.includes("中转") || appState.currentStatus.includes("行李");
  const driveFriendly = ["自驾", "包车"].includes(appState.transport);
  const wantsMountain = appState.interests.includes("太行山水") || appState.interests.includes("拍照打卡");
  const wantsAncient = appState.interests.includes("古建寺庙") || appState.interests.includes("黑神话同款古建");
  const wantsSlow = appState.interests.includes("轻松慢游");
  const wantsDeep = appState.interests.includes("小众深度");

  let mode = "city";
  if (transitMode || rainyMode) {
    mode = "city";
  } else if (easyMode || wantsSlow) {
    mode = "city";
  } else if (wantsMountain && driveFriendly) {
    mode = "mountain";
  } else if (wantsAncient && driveFriendly) {
    mode = "ancient";
  } else if (wantsAncient && !driveFriendly && wantsDeep) {
    mode = "ancient-light";
  }

  const routeNodesMap = {
    city: ["长治", "上党门", "长治博物馆"],
    mountain: ["长治", "八泉峡", "上党门"],
    ancient: ["长治", "法兴寺", "崇庆寺"],
    "ancient-light": ["长治", "上党门", "法兴寺"]
  };

  const titleMap = {
    city: `长治${appState.days}上党文化稳妥线`,
    mountain: `长治${appState.days}太行山水 + 市区收口线`,
    ancient: `长治${appState.days}古建深度线`,
    "ancient-light": `长治${appState.days}古建入门线`
  };

  const tagsMap = {
    city: ["上党文化", "市区顺路", appState.days],
    mountain: ["八泉峡", "太行山水", appState.days],
    ancient: ["法兴寺", "崇庆寺", appState.days],
    "ancient-light": ["古建入门", "少折返", appState.days]
  };

  const stayMap = {
    city: [
      "优先住潞州区老城片区、上党门周边或主商圈，晚饭和第二天出发都顺。",
      "如果你是一个人或情侣，这一带晚上更好找稳妥的饭店和散步路线。"
    ],
    mountain: [
      "建议住市区主商圈，不建议直接住太偏；第二天一早出城去八泉峡更稳。",
      "自驾或包车版更适合住出城更顺的位置，但还是别牺牲晚饭便利度。"
    ],
    ancient: [
      "古建深度线建议住市区，晚饭更稳，第二天一早再出发去县域点。",
      "如果只住一晚，不建议为了更靠近寺庙改住太偏。"
    ],
    "ancient-light": [
      "住市区最合适，第一天市区主线看完，第二天再补一个古建点更顺。",
      "公共交通版更要住打车方便的位置。"
    ]
  };

  const mealMap = {
    city: [
      "第一顿建议放在潞州区老城片区，先吃一顿热乎正餐，再慢慢逛上党门一线。",
      "长治这类城市更适合吃稳妥晋菜、刀削面、驴肉甩饼，不建议两顿都吃成小吃拼盘。"
    ],
    mountain: [
      "去八泉峡那天不要把午饭拖太晚，景区回来后再在市区补一顿完整晚饭更舒服。",
      "山水线更怕饿着走山路，带点水和轻食比盲找网红店更重要。"
    ],
    ancient: [
      "古建深度线午饭不要拖太晚，法兴寺、崇庆寺这类点更适合吃完再静下来慢慢看。",
      "晚上回市区再吃一顿像样的正餐，比在路上随便凑合体验好很多。"
    ],
    "ancient-light": [
      "古建入门线不追吃遍，重点是中午先吃稳，下午才有体力认真看内容。",
      "第一顿优先热菜 + 主食，别一上来只吃零散小吃。"
    ]
  };

  const trafficMap = {
    city: [
      "上党门、长治博物馆、市区老街这条线适合打车 + 步行，路线压紧一点更好走。",
      "这条线不建议再外挂太远的山水点。"
    ],
    mountain: [
      "八泉峡这天更适合自驾或包车，早点出发比午后出发值很多。",
      "如果你是公共交通，这次不建议硬塞八泉峡，真正落地的体验会被来回车程吃掉。"
    ],
    ancient: [
      "法兴寺、崇庆寺这类县域古建更适合自驾或包车，纯公共交通不适合排太满。",
      "古建深度线最怕今天一个县、明天一个县，结果大半时间都在赶路。"
    ],
    "ancient-light": [
      "如果不是自驾或包车，古建版更适合只保一个真正值得看的点。",
      "把打车和回市区时间留出来，体验会比硬追两个点更稳。"
    ]
  };

  const weather = mode === "mountain"
    ? [
        "去八泉峡这类山水线，早晚和峡谷里体感会比市区低，别按市区温度穿。",
        "下雨或大风时不建议硬走完整峡谷线，宁可把这天改回市区文化线。"
      ]
    : [
        "长治市区春秋早晚温差明显，白天逛城舒服，晚上加一件外套更稳。",
        "雨天更适合把重点放在博物馆、上党门一线和顺路逛吃。"
      ];

  const clothing = mode === "mountain"
    ? [
        "防滑鞋、轻便外套、水杯和充电宝都要带上，别穿纯拍照鞋去峡谷。",
        "如果要拍照，衣服颜色尽量简洁，山水背景里米白、深蓝、卡其更稳。"
      ]
    : [
        "市区线以舒服好走的鞋 + 一件可增减的外套最实用。",
        "如果晚上还想逛老城或河边，别只顾拍照穿不好走的鞋。"
      ];

  const spotGuides = mode === "mountain"
    ? [
        "八泉峡重点不是一口气把路走完，而是把最值得看的峡谷段、观景点和回程节奏保住。",
        "前一晚住得顺、早上出发早，体验会比中午才磨蹭上路好很多。"
      ]
    : mode === "ancient"
      ? [
          "法兴寺、崇庆寺这类点要先看建筑本体和时代差异，外围商业和配套放后面。",
          "古建线最怕顺序排反，一上来就把最好看的内容看乱了。"
        ]
      : [
          "上党门适合和长治博物馆放在一起看，先立住城市主线，再决定要不要补别的点。",
          "长治市区线真正值的是路线顺、吃饭稳，不是到此一游式乱串。"
        ];

  const localWarnings = mode === "mountain"
    ? [
        "八泉峡最怕晚出发又想当天把市区和山里都看满，最后两边都仓促。",
        "公共交通条件一般时，不建议硬把八泉峡塞成“顺手去一下”的点。"
      ]
    : mode === "ancient"
      ? [
          "古建线最怕把县域点排碎，真正折腾的是路，不是景点本身。",
          "如果不是古建爱好者，不建议为了凑深度硬追多个远点。"
        ]
      : [
          "长治市区线最怕看起来轻松，结果自己临时加山水远线，把整条线拖散。",
          "第一天晚饭没吃好、第二天又早起赶路，是这条线最常见的失误。"
        ];

  const dailyPlan = [];

  if (!longStay) {
    dailyPlan.push(
      createDayPlan({
        day: "推荐",
        title: transitMode ? "长治｜老城一线 + 稳妥晚饭" : "长治｜上党门主线 + 老城晚饭",
        keyword: transitMode ? "不折腾也能把长治玩明白" : "先把上党文化主线立住",
        commute: transitMode ? "围绕酒店或寄存点打车短接最稳" : "市区打车 + 步行最省心",
        intensity: easyMode ? "低" : "中低",
        budget: "单城市短线预算可控，关键是住对片区、吃对一顿饭。",
        morning: transitMode ? "先放行李或入住，只保上党门和一段老城主线，不拉远。" : "上午先去上党门，顺着老城一线看城门、街巷和城市骨架。",
        lunch: "中午回老城片区或主商圈吃热饭，优先稳妥正餐，不要空着肚子乱逛。",
        afternoon: rainyMode ? "下午补长治博物馆，把室内内容看明白，雨天也不狼狈。" : "下午补长治博物馆或市区第二轻量点，别为了完成度硬加远线。",
        evening: easyMode ? "晚上就在住处附近吃饭收尾，不拖太晚。" : "晚上留给老城散步和一顿像样晚饭，把节奏慢下来。",
        stay: stayMap.city[0],
        food: "去哪里吃：潞州区老城片区、上党门周边或主商圈。吃什么：驴肉甩饼、刀削面、过油肉、稳妥热菜。怎么点：1个主食 + 1个热菜就够，不要全点小吃。",
        wear: easyMode ? "舒服好走的鞋最重要，长辈和孩子版不要为了拍照牺牲脚感。" : "舒服好走的鞋 + 一件可增减外套，晚上逛老城更从容。",
        booking: "长治博物馆这类点先看开放时间，别把下午卡到闭馆边上。",
        why: "第一次来长治，先把上党门和市区主线看明白，比一上来就拉太行远线更落地。",
        coreStops: "上党门先看城市入口感，再补博物馆或老城细节；时间不够时先保上党门主线。",
        photoTip: "上党门和老城傍晚更有层次，白天中午不值得为拍照绕来绕去。",
        skipTip: "可以放弃：所有不顺路的临时加项，尤其是当天往返的远山水点。",
        peopleNote: easyMode ? "这版最重要的是少走路、少折返、先吃热饭。" : "这版最重要的是把主线和晚饭排顺，不追数量。",
        reminder: transitMode ? "带行李时不要硬拖进老街深处，先放好东西再逛。" : "长治真正怕的是自己临时加远线，把一天拖散。",
        badWeather: "下雨就把重点放在长治博物馆 + 老城顺路逛吃，不走远。",
        localTip: "本地人第一次带朋友逛长治，通常先排上党门和老城，再决定要不要补别的。"
      })
    );
  } else if (mode === "mountain") {
    dailyPlan.push(
      createDayPlan({
        day: "Day1",
        title: "长治市区｜上党门 + 老城晚饭 + 提前收状态",
        keyword: "先把市区主线收住，给第二天八泉峡留体力",
        commute: "市区打车 + 步行，今天主动少折返",
        intensity: easyMode ? "低" : "中低",
        budget: "今天花钱重点在住对片区、晚饭吃稳，不在景点数量。",
        morning: "上午先看上党门和老城一线，先把城市主线立住，不外接远点。",
        lunch: "中午就在老城片区吃一顿热饭，优先驴肉甩饼、刀削面或一份稳妥热菜 + 主食。",
        afternoon: rainyMode ? "下午把长治博物馆补上，晚上早点回酒店，为第二天腾体力。" : "下午补长治博物馆或轻量散步，不排第二个硬点。",
        evening: "晚上早点吃完回酒店，不把夜景排太晚，第二天才能早出发去八泉峡。",
        stay: stayMap.mountain[0],
        food: "去哪里吃：潞州区老城片区或主商圈。吃什么：驴肉甩饼、刀削面、过油肉、家常热菜。怎么点：今天别吃太散，保一顿完整晚饭最值。",
        wear: "市区线还是以舒服鞋 + 一件外套为主，明天去峡谷的装备今晚就准备好。",
        booking: "如果第二天是包车或自驾，今天晚上把出发时间定死，别拖到临时决定。",
        why: "八泉峡真正舒服的排法，不是第一天也塞满，而是今天主动少排，第二天整天留给山里。",
        coreStops: "今天重点不是补很多点，而是把上党门这条城市入口线看明白。",
        photoTip: "上党门傍晚能拍，但今天别为了照片拖太晚。",
        skipTip: "可以放弃：今天所有看起来还能顺手补的远点。",
        peopleNote: "山水版真正值的是第二天整块时间，不是第一天硬塞更多市区点。",
        reminder: "今天晚饭别拖太晚，也别熬夜，第二天早出发差别很大。",
        badWeather: "如果你明天看天气不稳，今晚就准备把八泉峡改回市区文化线。",
        localTip: "会玩的人做八泉峡线，第一天一定主动减内容。"
      }),
      createDayPlan({
        day: "Day2",
        title: "八泉峡｜整天只保这一个大点，返程前不乱加",
        keyword: "山水线最怕贪多，一天就把八泉峡走明白",
        commute: driveFriendly ? "自驾或包车最稳，尽量一早出发" : "公共交通不建议硬排这条线",
        intensity: easyMode ? "中" : "中高",
        budget: "今天的钱主要花在交通和景区，不要再分散到其他无关加项上。",
        morning: "早点出发去八泉峡，上午先走最核心的一段，不要一上来就被拍照和绕路拖慢。",
        lunch: "中午景区内或顺路简单补给，别拖到太晚；山路线最怕饿着走。",
        afternoon: "下午按体力收尾，状态一般就及时回程，不硬凑每一段都走满。",
        evening: "回市区或直接返程，晚饭以顺路、热乎、坐得下为主。",
        stay: "如果当天返程，就不再换酒店；如果还留一晚，继续住市区主商圈最省心。",
        food: "去哪里吃：回市区后再补正餐最稳。吃什么：热汤面、家常热菜、刀削面。怎么点：山里那顿只保补给，真正晚饭回城再吃。",
        wear: "防滑鞋、轻便外套、水杯都要带，别穿纯拍照鞋走峡谷。",
        booking: "出发前确认天气和返程时间，山水线最怕回程被自己压缩。",
        why: "八泉峡这种点最值得的排法，就是整天只保它，不再硬塞别的市区或古建点。",
        coreStops: "今天的重点是核心峡谷段和最值的观景视角，不追“全走完”的完成度。",
        photoTip: "上午光线更干净，回程前补几张广角视角就够，不值得为拍照多折腾一小时。",
        skipTip: "可以放弃：回城后再临时补市区景点，或者为了“来都来了”继续加小点。",
        peopleNote: easyMode ? "如果是亲子或长辈版，今天宁可缩短路线，也别把山路走成硬扛。" : "山水版最重要的是体力管理，不是完成度。",
        reminder: "下雨、大风或状态不好时，要敢于缩线，不要被“一定要走满”绑住。",
        badWeather: "如果天气不好，直接把这天改成上党门 + 博物馆 + 老城逛吃，会比硬冲山里舒服很多。",
        localTip: "真正懂长治的人排八泉峡，都会把它单独当成一天。"
      })
    );
  } else if (mode === "ancient" || mode === "ancient-light") {
    dailyPlan.push(
      createDayPlan({
        day: "Day1",
        title: "长治市区｜上党门 + 长治博物馆 + 老城晚饭",
        keyword: "先立住上党文化主线，再进古建细看",
        commute: "市区打车 + 步行最稳",
        intensity: easyMode ? "低" : "中低",
        budget: "今天的钱优先花在住处片区和一顿稳定正餐上。",
        morning: "上午先看上党门，别急着直接跑县域古建，先把长治这座城的主线立住。",
        lunch: "中午在老城片区吃热饭，优先驴肉甩饼、刀削面或一顿稳妥晋菜。",
        afternoon: "下午补长治博物馆，把上党文化和第二天古建要看的门道先对上。",
        evening: "晚上在老城片区慢逛 + 吃饭，早点收，给第二天古建留体力。",
        stay: stayMap[mode][0],
        food: "去哪里吃：潞州区老城片区、上党门周边。吃什么：驴肉甩饼、刀削面、过油肉、热菜。怎么点：先吃稳，不要把注意力都放在小吃上。",
        wear: "舒服好走的鞋最重要，第二天去寺庙和古建点更费脚。",
        booking: "把第二天出发时间定好，古建线最怕早上磨蹭，结果核心点都挤在下午。",
        why: "第一天先看上党门和博物馆，是为了第二天去法兴寺、崇庆寺时不只是走马观花。",
        coreStops: "上党门和博物馆今天只抓主线，不求铺得太满，重点是为第二天做铺垫。",
        photoTip: "老城傍晚更好拍，白天主要用来看主线和找感觉。",
        skipTip: "可以放弃：今天临时外接县域古建点，或者又老城又商圈两头跑。",
        peopleNote: "古建版真正值的是第二天看懂，而不是第一天先把体力走空。",
        reminder: "古建线最怕第一天晚饭拖太久，第二天出发又晚。",
        badWeather: "如果第二天天气一般，法兴寺和崇庆寺依旧能走，但要主动收掉无关绕路。",
        localTip: "懂门道的人排古建线，第一天通常先把城市背景补起来。"
      }),
      createDayPlan({
        day: "Day2",
        title: mode === "ancient" ? "法兴寺 + 崇庆寺｜只做一条古建主线" : "法兴寺｜保一个真正值得看的古建点",
        keyword: mode === "ancient" ? "古建线看的是差异，不是到此一游数量" : "公共交通或轻量版，宁可少看也别看散",
        commute: mode === "ancient" ? (driveFriendly ? "自驾或包车最顺，早出发最值" : "不建议硬做双点古建深度线") : "打车或包车保一个主点更稳",
        intensity: easyMode ? "中低" : "中",
        budget: mode === "ancient" ? "今天的钱应该优先花在更顺的转场上，而不是现场乱补加项。" : "今天重点是看懂一个核心点，不靠数量堆价值。",
        morning: mode === "ancient" ? "上午先去法兴寺，先抓建筑本体和最有辨识度的细节，不要先被外围分散注意力。" : "上午去法兴寺，先把一个真正值得看的古建点看明白。",
        lunch: "中午在顺路位置先吃热饭，不要拖到太晚；古建线下午更需要体力和耐心。",
        afternoon: mode === "ancient" ? "下午去崇庆寺，重点看和上午点位的差异，不再加第三个远点。" : "下午如果状态和交通都顺，再补一个轻量点；不顺就直接回市区。",
        evening: "晚上回长治市区吃晚饭收尾，不再补别的内容。",
        stay: "如果当天返程，就不再换酒店；如果还住一晚，继续住市区最稳。",
        food: "去哪里吃：回长治市区后再补正餐。吃什么：刀削面、过油肉、热菜、家常汤面。怎么点：古建线别吃太散，回城后安稳吃一顿最舒服。",
        wear: "舒服好走的鞋 + 一件轻便外套，寺庙和古建线别穿纯拍照鞋。",
        booking: "今天最重要的是出发时间和回程时间，别把两头都压得太满。",
        why: mode === "ancient" ? "古建深度线最值的是看出差异，只保法兴寺 + 崇庆寺这一条主线，比加第三个点更稳。" : "公共交通或轻量版不适合贪多，保一个主点反而更像真的看懂了。",
        coreStops: mode === "ancient" ? "法兴寺先看建筑本体和关键细节，崇庆寺再看差异，不要先把时间花在外围商业和闲逛上。" : "法兴寺今天就是唯一主角，时间不够时只保它。",
        photoTip: "古建拍照更适合安静、光线柔和的时候，不值得为补点一路狂赶。",
        skipTip: mode === "ancient" ? "可以放弃：所有顺嘴一提的第三、第四个古建点。" : "可以放弃：为了凑深度硬补第二个远点。",
        peopleNote: easyMode ? "亲子和长辈版今天更要主动减内容，不要把古建线排成赶场。" : "古建版最重要的是看懂主线，不是拍遍所有角度。",
        reminder: "县域点最怕的是路上时间被低估，今天一定反推回城和返程。",
        badWeather: "如果天气不好，就保法兴寺一个主点，别硬拼双点。",
        localTip: mode === "ancient" ? "真正会排古建的人，一天通常只保一到两个真正有价值的点。" : "古建轻量版的关键是敢于少排。"
      })
    );
  } else {
    dailyPlan.push(
      createDayPlan({
        day: "Day1",
        title: "长治市区｜上党门 + 长治博物馆 + 老城晚饭",
        keyword: "第一次来先把长治主线看明白",
        commute: "市区内打车 + 步行最省心",
        intensity: easyMode ? "低" : "中低",
        budget: "今天预算重点是住对片区、晚饭吃稳，不在景点数量。",
        morning: "上午先去上党门，顺着老城一线慢慢看，先把长治这座城的骨架立住。",
        lunch: "中午就在潞州区老城片区吃热饭，优先驴肉甩饼、刀削面或过油肉这类稳妥内容。",
        afternoon: rainyMode ? "下午转去长治博物馆，把室内内容看明白，雨天也不狼狈。" : "下午补长治博物馆，或者只留一个第二轻量点，不为完成度硬加。",
        evening: easyMode ? "晚上就近吃饭收尾，不排太晚。" : "晚上留给老城散步和一顿像样晚饭，把第一天节奏慢下来。",
        stay: stayMap.city[0],
        food: "去哪里吃：潞州区老城片区、上党门周边。吃什么：驴肉甩饼、刀削面、过油肉、家常热菜。怎么点：先保一顿完整正餐，再补尝鲜。",
        wear: easyMode ? "舒服鞋最重要，带老人孩子时别为了拍照牺牲脚感。" : "舒服好走的鞋 + 一件可增减外套，晚上逛老城更从容。",
        booking: "长治博物馆先看开放时间，别把下午卡到闭馆边上。",
        why: "长治这座城真正适合的第一天排法，是先看上党门和城市主线，而不是一上来就跑远山水或县域古建。",
        coreStops: "上党门今天是主线核心，时间不够时先保它，再决定要不要补博物馆。",
        photoTip: "老城和上党门傍晚更有味道，中午不值得专门为了拍照折返。",
        skipTip: "可以放弃：今天所有不顺路的第二商圈和临时远点。",
        peopleNote: easyMode ? "这一天最重要的是少走路、先吃热饭、晚上不狼狈。" : "这一天最重要的是把城市主线立住。",
        reminder: "长治市区线最怕的是自己临时加远线，把原本很顺的一天拖乱。",
        badWeather: "下雨就把重点放在长治博物馆 + 老城顺路逛吃，不外接远点。",
        localTip: "第一次来长治，先走上党门 + 老城这条主线，通常最不容易踩空。"
      }),
      createDayPlan({
        day: "Day2",
        title: easyMode ? "老顶山 / 漳泽湖 二选一｜轻松收尾日" : "老顶山 + 漳泽湖｜第二天只做一条顺路补充线",
        keyword: easyMode ? "第二天别贪多，保一个顺路补点就够" : "第二天补城市外围，不再乱加远线",
        commute: "今天按住处顺路走，打车最省心",
        intensity: easyMode ? "低" : "中低",
        budget: "今天不靠加点位提高价值，靠顺路和节奏提高舒服度。",
        morning: easyMode ? "上午在老顶山和漳泽湖里二选一，只保一个最顺路的内容。" : "上午去老顶山，节奏放慢一点，不要把第二天排成赶场。",
        lunch: "午饭还是优先顺路热饭，别特意绕远找店。",
        afternoon: easyMode ? "下午根据状态直接回市区喝茶、休息或早点返程。" : "下午补漳泽湖或市区顺路轻量散步，不再加第三个点。",
        evening: "晚上按返程时间收，不再为了补数量拉长战线。",
        stay: "如果当天返程，就不再换酒店；如果还住一晚，继续住潞州区老城或主商圈最省心。",
        food: "去哪里吃：主商圈或老城返程顺路片区。吃什么：刀削面、家常热菜、热汤面。怎么点：今天以稳妥、顺路为主。",
        wear: "继续以舒服鞋 + 外套为主，第二天别因为是收尾日就硬顶。",
        booking: "第二天最重要的是返程时间别被自己压缩。",
        why: "长治 2天1晚 最容易出问题的地方，就是第二天还想补太多。真正好的排法，是补一个顺路外围点就收。",
        coreStops: "老顶山和漳泽湖这类内容只保其一或一轻一重，不要把第二天做成补漏清单。",
        photoTip: "如果要拍照，上午山体或湖面光线更干净；傍晚够拍就收，不值得为照片加远点。",
        skipTip: "可以放弃：第二天临时再拉去八泉峡、法兴寺这类会拖散整天的远点。",
        peopleNote: easyMode ? "这一天真正值的是舒服收尾，不是补完整度。" : "这一天最重要的是顺路和机动。",
        reminder: "第二天最怕心态变成“还有空就再加一个”，最后整条线又散了。",
        badWeather: "如果天气不好，就把老顶山改成市区轻量逛吃或博物馆补充。",
        localTip: "长治 2天1晚 做得舒服的人，第二天通常都很克制。"
      })
    );
  }

  if (appState.days === "3天2晚") {
    dailyPlan.push(
      createDayPlan({
        day: "Day3",
        title: "长治｜补一个顺路内容后返程",
        keyword: "第三天只保一个最值补点，不重开一条新线",
        commute: "围绕住处和返程点顺路安排",
        intensity: "低",
        budget: "第三天以返程和顺路补充为主，不适合再开高成本新线。",
        morning: "上午只补一个最顺路、你前两天没看够的点，比如博物馆、老城某段或主商圈收口。",
        lunch: "午饭顺路解决，不特意绕远。",
        afternoon: "按返程时间收尾，不外接新远线。",
        evening: "返程。",
        stay: "通常不再换酒店。",
        food: "去哪里吃：住处附近或返程顺路片区。吃什么：稳妥热食即可。",
        wear: "舒服为主，今天不是硬走日。",
        booking: "最重要的是返程时间和退房时间别卡乱。",
        why: "第三天最怕的是觉得还有半天就再开一条新线，最后把整趟节奏打散。",
        coreStops: "今天没有新主线，只做收尾补充。",
        photoTip: "今天不是专门拍照日，顺手留几张就够。",
        skipTip: "可以放弃：所有需要重新出城或重新拉长转场的加项。",
        peopleNote: "第三天的价值在收口，不在重开。",
        reminder: "别让返程变成整趟最赶的一段。",
        badWeather: "天气不好就直接压缩补点。",
        localTip: "会排三天线的人，最后一天都很克制。"
      })
    );
  }

  return personalizeResult({
    status: "ok",
    destination: appState.destination,
    title: titleMap[mode],
    profile: transitMode
      ? "你现在更适合一条长治市区省力版路线。重点不是看多少，而是上党门主线顺、吃饭稳、带行李也不狼狈。"
      : mode === "mountain"
        ? "这次更适合走“长治市区收状态 + 八泉峡整天主线”的排法。真正值的不是把市区和峡谷全塞满，而是把八泉峡单独当成一天来走。"
        : mode === "ancient"
          ? "这次更适合走长治古建深度线。重点不是把县域点堆满，而是把法兴寺、崇庆寺这类真正有门道的点排顺、看懂。"
          : mode === "ancient-light"
            ? "你这次更适合长治古建入门线。重点不是追很多远点，而是先把市区主线看明白，再保一个真正值得看的古建点。"
            : "这次更适合长治市区主线 + 顺路外围补充线。先把上党门和老城看明白，再决定第二天补哪个更顺路的点，体验会比乱拉远线更好。",
    routeNodes: routeNodesMap[mode],
    tags: tagsMap[mode],
    fitReason: [
      mode === "mountain"
        ? "你这次的兴趣和交通方式，已经满足把八泉峡单独拉成一天的条件。"
        : mode === "ancient"
          ? "你这次更像古建深度需求，所以系统把法兴寺、崇庆寺拉成了一条单独主线。"
          : "长治更适合围绕一条清晰主线来排，不建议市区、太行、古建远点全部混排。",
      driveFriendly
        ? `你这次主交通是${appState.transport}，所以系统敢把更远的内容排成真正可落地的一天。`
        : `你这次主交通是${appState.transport}，系统已经主动收掉那些看起来想去、实际很折腾的远点。`,
      easyMode
        ? "因为你是亲子 / 长辈方向，系统已经主动压缩内容，宁可少看一点，也先把舒服度保住。"
        : `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合先把主线、晚饭和第二天的节奏排明白。`
    ],
    dailyPlan,
    avoid: mode === "mountain"
      ? [
          "这次不建议在八泉峡当天再加市区第二大点，真正会拖坏体验的是转场，不是景点本身。",
          !driveFriendly ? "如果不是自驾或包车，这次不建议硬排八泉峡。" : ""
        ].filter(Boolean)
      : mode === "ancient"
        ? [
            "这次不建议在法兴寺、崇庆寺之外再加第三个县域古建点。",
            !driveFriendly ? "不是自驾或包车时，不建议硬做双点古建深度线。" : ""
          ].filter(Boolean)
        : [
            "这次不建议把八泉峡硬塞进市区 2 天线里，真正损失的是整条路线的顺滑度。",
            "这次不建议今天市区、明天古建、后天山水三头都想碰一点。"
          ],
    traffic: trafficMap[mode],
    stayTips: stayMap[mode],
    mealAdvice: mealMap[mode],
    weather,
    clothing,
    spotGuides,
    localWarnings,
    budget: buildBudgetTips(),
    feasibility: buildFeasibility(routeNodesMap[mode]),
    adjustButtons: ["我不想走太远", "今天下雨了", "想改成古建线", "想改成山水线", "我想多吃一点"]
  });
}

function buildThreeDayTail(cityName, extraSpot, extraArea) {
  return createDayPlan({
    day: "Day3",
    title: `${cityName}｜补一个顺路内容后返程`,
    keyword: "第三天只保一个顺路补点，不重开新主线",
    commute: "围绕住处和返程点顺路安排",
    intensity: "低",
    budget: "第三天以返程和顺路补充为主，不适合再开高成本新线。",
    morning: `上午只补一个最顺路、你前两天没看够的点，比如 ${extraSpot}。`,
    lunch: `午饭就在 ${extraArea} 顺路解决，不特意绕远。`,
    afternoon: "按返程时间收尾，不外接新远线。",
    evening: "返程。",
    stay: "通常不再换酒店。",
    food: `去哪里吃：${extraArea}。吃什么：稳妥热食即可。怎么点：今天以顺路、热乎为主。`,
    wear: "舒服为主，今天不是硬走日。",
    booking: "最重要的是返程时间和退房时间别卡乱。",
    why: "第三天最怕的是觉得还有半天就再开一条新线，最后把整趟节奏打散。",
    coreStops: "今天没有新主线，只做收尾补充。",
    photoTip: "今天不是专门拍照日，顺手留几张就够。",
    skipTip: "可以放弃：所有需要重新出城或重新拉长转场的加项。",
    peopleNote: "第三天的价值在收口，不在重开。",
    reminder: "别让返程变成整趟最赶的一段。",
    badWeather: "天气不好就直接压缩补点。",
    localTip: "会排三天线的人，最后一天都很克制。"
  });
}

function buildConcreteCityResult(destination) {
  const longStay = ["2天1晚", "3天2晚", "4天3晚"].includes(appState.days);
  const easyMode = ["亲子", "父母长辈"].includes(appState.peopleType) || appState.currentStatus.includes("老人孩子");
  const rainyMode = appState.currentStatus.includes("天气不好");
  const transitMode = appState.currentStatus.includes("中转") || appState.currentStatus.includes("行李");
  const driveFriendly = ["自驾", "包车"].includes(appState.transport);
  const wantsPhoto = appState.interests.includes("拍照打卡");
  const wantsAncient = appState.interests.includes("古建寺庙") || appState.interests.includes("黑神话同款古建");
  const wantsFood = appState.interests.includes("面食美食");
  const wantsMountain = appState.interests.includes("太行山水") || appState.interests.includes("黄河风光");
  const wantsFaith = appState.interests.includes("五台山礼佛");

  const guides = {
    "太原": () => {
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: transitMode ? "太原｜晋祠半日 + 钟楼街晚饭" : "太原｜晋祠 + 山西博物院 二选一 + 钟楼街",
          keyword: "第一次来先把山西入口看明白",
          commute: "市区打车最省心，不建议同天跨平遥。",
          intensity: easyMode ? "低" : "中低",
          budget: "太原短线关键是住对区域、吃对第一顿饭。",
          morning: transitMode ? "先去晋祠，只保核心古建线，不拉别的远点。" : "上午先去晋祠，重点看圣母殿、鱼沼飞梁、古树名泉。",
          lunch: "午饭回市区，优先刀削面 + 过油肉，别一上来就吃散小吃。",
          afternoon: rainyMode ? "下午改去山西博物院，室内更稳。" : "下午看体力补山西博物院或直接回酒店休息。",
          evening: wantsFood ? "晚上留给钟楼街和柳巷逛吃，把山西第一顿味觉记忆吃明白。" : "晚上去钟楼街或柳巷收尾，走一段顺路夜景。",
          stay: "住柳巷、钟楼街、迎泽区最省心。",
          food: "去哪里吃：柳巷、钟楼街。吃什么：刀削面、过油肉、羊杂割。怎么点：先一顿正餐，再补小吃。",
          wear: "舒服鞋 + 一件可增减外套最实用。",
          booking: "如果要补山西博物院，先看预约和开放时间。",
          why: "太原最值的不是景点堆满，而是先把晋祠和市区主线排顺。",
          coreStops: "晋祠优先看核心古建，不要把时间先花在外围随便逛。",
          photoTip: "晋祠下午光线更柔和，钟楼街适合傍晚和夜景。",
          skipTip: "可以放弃：同天再跨平遥，或者临时加太远的郊外点。",
          peopleNote: easyMode ? "太原版最重要的是少折返、先吃热饭。" : "太原版最重要的是把人文主线看明白。",
          reminder: "晋祠比很多人想象中费脚，别穿纯拍照鞋。",
          badWeather: "下雨就把重点放在山西博物院 + 钟楼街。",
          localTip: "第一次来太原，先走晋祠 + 老城，比到处拼点更像会玩。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: "晋祠 + 钟楼街｜先把太原主线立住",
            keyword: "先看晋文化入口，再把第一顿山西味吃明白",
            commute: "市区打车最省心",
            intensity: easyMode ? "低" : "中低",
            budget: "今天花钱重点是住处片区和一顿稳妥正餐。",
            morning: "上午去晋祠，重点看圣母殿、鱼沼飞梁、古树名泉。",
            lunch: "中午回市区吃刀削面 + 过油肉，别把第一顿吃成散小吃。",
            afternoon: "下午按状态回酒店休息或轻量散步，不再拉远。",
            evening: wantsFood ? "晚上留给钟楼街、柳巷慢慢逛吃，把山西小吃和正餐顺路穿起来。" : "晚上去钟楼街或柳巷收尾，别再折返第二商圈。",
            stay: "住柳巷、钟楼街或迎泽区最顺。",
            food: "去哪里吃：柳巷、钟楼街。吃什么：刀削面、过油肉、羊杂割。怎么点：先热菜 + 主食，再补尝鲜。",
            wear: "舒服鞋 + 一件薄外套。",
            booking: "第二天如果要去博物院，今晚先看预约。",
            why: "太原第一天最值的是把晋祠和晚饭排顺，不是满城乱跑。",
            coreStops: "晋祠先抓核心建筑，别只在门口拍照就走。",
            photoTip: "钟楼街夜景比白天更有氛围。",
            skipTip: "可以放弃：第一天再硬补太原周边远点。",
            peopleNote: "第一天重点是收状态，不追数量。",
            reminder: "太原最怕看起来点不多，实际来回折返很多。",
            badWeather: "坏天气就把晋祠压缩，补山西博物院。",
            localTip: "会排太原的人，第一天一定先保晋祠。"
          }),
          createDayPlan({
            day: "Day2",
            title: wantsFood ? "山西博物院 + 食力版午晚餐" : "山西博物院 + 晋阳湖 / 汾河轻松收尾",
            keyword: wantsFood ? "第二天用博物馆 + 吃饭把太原玩完整" : "第二天补室内主线，再留一点轻松感",
            commute: "市区顺路打车，不外接平遥",
            intensity: easyMode ? "低" : "中低",
            budget: "今天不靠加点位提高价值，靠博物馆 + 晚饭提高完整度。",
            morning: "上午去山西博物院，把前一天的晋祠主线和山西整体脉络对起来。",
            lunch: wantsFood ? "中午专门排一顿更像样的晋菜，不急着赶下一个点。" : "午饭顺路解决，先保热饭。",
            afternoon: easyMode ? "下午去晋阳湖或汾河边轻松走一段，不再加重内容。" : "下午去晋阳湖或汾河边散步收尾，别再拉第二主线。",
            evening: wantsFood ? "晚上再补一顿你昨天没吃到的代表性内容，像样收尾。" : "晚上按返程或休息节奏收，不再折返。",
            stay: "继续住老城或主商圈最省心。",
            food: wantsFood ? "去哪里吃：长风商务区或老城主商圈。吃什么：过油肉、山西炒菜、面食。怎么点：今天更适合一顿完整晋菜。" : "去哪里吃：主商圈顺路馆子。吃什么：刀削面、热汤面、家常热菜。",
            wear: "继续以舒服鞋为主。",
            booking: "博物院开放时间和预约信息要提前看。",
            why: "第二天把山西博物院补上，比临时拉平遥或周边更稳更完整。",
            coreStops: "博物院重点抓山西历史主线，不必馆馆都细看。",
            photoTip: "晋阳湖和汾河傍晚更舒服，白天不值得专门折返拍照。",
            skipTip: "可以放弃：第二天再硬跨城去平遥。",
            peopleNote: "太原两天版真正值的是完整、不折腾。",
            reminder: "第二天最怕觉得还有空，就临时再加一个远点。",
            badWeather: "如果下雨，博物院 + 商圈版最稳。",
            localTip: "太原 2 天线做得舒服的人，第二天通常只保博物院和一条轻松收尾线。"
          })
        );
        if (appState.days === "3天2晚") dailyPlan.push(buildThreeDayTail("太原", "钟楼街再逛一段或晋阳湖收口", "老城主商圈"));
      }

      return personalizeResult({
        status: "ok",
        destination: appState.destination,
        title: `太原${appState.days}入门稳妥线`,
        profile: transitMode ? "你现在更适合一条太原省力版路线。关键不是看多，而是晋祠主线顺、晚饭稳、中转也不狼狈。" : "太原最适合当山西入口城市来排。把晋祠、山西博物院和老城晚饭顺起来，体验会比乱跨城更完整。",
        routeNodes: ["太原", "晋祠", "山西博物院"],
        tags: ["晋文化入口", "老城逛吃", appState.days],
        fitReason: ["太原最适合做山西入门线，不建议短天数里再硬跨平遥。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合把晋祠和市区主线看透。`],
        dailyPlan,
        avoid: ["这次不建议同天再跨平遥。", "这次不建议把晋祠、博物馆和太原周边远点全塞满。"],
        traffic: ["市区内打车最省心。", "半天和 1 天版都不建议再跨去平遥。"],
        stayTips: ["住柳巷、钟楼街或迎泽区最省心。", "如果第二天很早走，高铁党可以住太原南站附近。"],
        mealAdvice: ["第一顿优先刀削面、过油肉、羊杂割。", "钟楼街适合晚上慢慢补小吃，不建议一上来就全吃散。"],
        weather: ["春秋早晚温差明显，晚上加一件外套更稳。", "夏天中午别在室外硬走太久。"],
        clothing: ["舒服好走的鞋最重要。", "带个充电宝和水杯更从容。"],
        spotGuides: ["晋祠是太原最重要的人文入口。", "山西博物院适合放在第二天补全山西主线。"],
        localWarnings: ["太原最怕行程排散。", "只有半天时，宁可只保一个核心点。"],
        budget: buildBudgetTips(),
        feasibility: buildFeasibility(["太原", "晋祠", "山西博物院"]),
        adjustButtons: ["我不想走太远", "今天下雨了", "我想多吃一点", "只保半天版"]
      });
    },
    "大同": () => {
      const deepMode = wantsAncient || wantsPhoto;
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: transitMode ? "大同古城 + 华严寺轻量版" : "云冈石窟 + 大同古城夜景",
          keyword: "大同一天只保一条主线最舒服",
          commute: transitMode ? "围绕古城和住处短接最稳" : "上午云冈，下午回古城最顺",
          intensity: easyMode ? "低" : "中",
          budget: "大同短线重点是交通 + 一顿稳妥正餐。",
          morning: transitMode ? "上午只保华严寺和古城一线，不拉远。" : "上午先去云冈石窟，优先看核心窟和大佛，不追全走完。",
          lunch: "中午回城吃一顿正餐，优先烧麦、刀削面或铜火锅。",
          afternoon: transitMode ? "下午继续古城轻松走一段。" : deepMode ? "下午补华严寺，古建和辽金建筑感会更完整。" : "下午回古城，轻量看华严寺或善化寺二选一。",
          evening: "晚上留给大同古城夜景和晚饭，不再拉第二商圈。",
          stay: "住古城边最顺。",
          food: "去哪里吃：鼓楼、华严寺周边。吃什么：烧麦、刀削面、浑源凉粉。怎么点：先正餐，再补凉粉。",
          wear: "防风外套和舒服鞋都很重要。",
          booking: "云冈尽量放上午，寺庙注意闭馆时间。",
          why: "大同真正值的是云冈 + 古城，不是一天里把远线和市区全塞进去。",
          coreStops: "云冈先看核心窟和大佛，华严寺先抓主殿和辽金气质。",
          photoTip: "云冈上午更稳，古城傍晚到夜景更出片。",
          skipTip: "可以放弃：同天再硬加悬空寺或应县木塔。",
          peopleNote: "大同一天版关键是别贪远线。",
          reminder: "云冈很大，别把每个窟都当成必须看完。",
          badWeather: "下雨时把重点压回华严寺 + 古城。",
          localTip: "第一次来大同，一天只保云冈和古城是最稳的排法。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: "云冈石窟 + 华严寺 / 大同古城夜景",
            keyword: "大同的第一天就该把石窟和古城抓住",
            commute: "上午去云冈，下午回古城最顺",
            intensity: easyMode ? "中低" : "中高",
            budget: "今天主要花在景区交通和门票上。",
            morning: "上午先去云冈石窟，先抓核心窟和最有代表性的造像变化。",
            lunch: "中午回城吃烧麦、刀削面或一顿稳妥热菜，别拖太晚。",
            afternoon: deepMode ? "下午重点补华严寺，古建爱好者状态好再补善化寺。" : "下午补华严寺或善化寺二选一，不为完成度全都塞。",
            evening: "晚上留给大同古城夜景和一顿像样晚饭，早点收。",
            stay: "住古城边最省心。",
            food: "去哪里吃：鼓楼、华严寺周边。吃什么：烧麦、刀削面、浑源凉粉、铜火锅。怎么点：今天先保一顿完整正餐。",
            wear: "防风外套 + 好走的鞋，夜景比太原更冷。",
            booking: "云冈放上午最值，寺庙注意闭馆时间。",
            why: "云冈上午看、古城下午接，是大同最顺的一条主线。",
            coreStops: "云冈先看核心窟和大佛，华严寺再看辽金古建气质。",
            photoTip: "云冈上午光线更稳，古城蓝调时刻更好拍。",
            skipTip: "可以放弃：第一天再临时拉悬空寺、应县木塔。",
            peopleNote: "大同第一天最怕内容过满，结果每个点都只看个皮毛。",
            reminder: "不要把云冈想成一个顺手点，它本身就值得半天以上。",
            badWeather: "坏天气时缩短云冈室外停留，把重心压回寺庙和古城。",
            localTip: "大同 2 天版最像本地人会排的，就是第一天稳稳抓住云冈和古城。"
          }),
          createDayPlan({
            day: "Day2",
            title: driveFriendly ? "悬空寺 / 应县木塔 二选一 + 回城收尾" : "大同古城深看 + 博物馆轻补",
            keyword: driveFriendly ? "第二天只保一个远线，别贪双点" : "非自驾版第二天别硬塞远线",
            commute: driveFriendly ? "自驾或包车去远线最稳" : "市区打车 + 步行为主",
            intensity: easyMode ? "中低" : "中",
            budget: driveFriendly ? "今天的预算重点在更顺的转场。" : "今天重点是把市区线看扎实，不靠远线堆价值。",
            morning: driveFriendly ? "上午悬空寺和应县木塔二选一，选一个看明白比两边都沾一点强。" : "上午在古城继续深看华严寺、善化寺或大同博物馆。",
            lunch: "午饭顺路解决，别特意绕远。",
            afternoon: driveFriendly ? "下午看完就回程，不再加别的远点。" : "下午继续古城慢走或去大同博物馆，不拉外线。",
            evening: "晚上按返程或休息节奏收尾。",
            stay: "如果还住一晚，继续住古城边最顺。",
            food: "去哪里吃：古城周边或回城顺路馆子。吃什么：烧麦、刀削面、热菜。怎么点：今天以顺路稳妥为主。",
            wear: "如果走悬空寺，防滑鞋更重要。",
            booking: "热门点位先看限流和返程时间。",
            why: driveFriendly ? "大同第二天最怕既想悬空寺又想应县木塔，最后全程都在赶路。" : "非自驾版真正舒服的排法，是把市区线看扎实，不硬塞远点。",
            coreStops: driveFriendly ? "今天只保一个远线主角。" : "今天只补古城和博物馆主线，不开新战场。",
            photoTip: "远线版今天不是主拍照日，重在顺利收尾。",
            skipTip: "可以放弃：同天双塞悬空寺 + 应县木塔。",
            peopleNote: "第二天的价值在克制，不在补满。",
            reminder: "大同最怕第二天心态变成“还有空就再加一个”。",
            badWeather: "坏天气直接留市区，不硬冲远线。",
            localTip: "懂大同的人，第二天远线一定只保一个。"
          })
        );
        if (appState.days === "3天2晚") dailyPlan.push(buildThreeDayTail("大同", "善化寺或大同博物馆收口", "古城周边"));
      }
      return personalizeResult({
        status: "ok", destination: appState.destination, title: `大同${appState.days}石窟古城线`, profile: "大同最值的是把云冈石窟、大同古城和辽金古建顺起来，不建议短天数里再乱拉远线。", routeNodes: ["大同", "云冈石窟", "大同古城"], tags: ["石窟", "古城", appState.days], fitReason: ["大同更适合做石窟 + 古城主线。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，适合先抓云冈和古城，再决定远线。`], dailyPlan, avoid: ["这次不建议同天双塞悬空寺和应县木塔。", "非自驾版不建议硬排八九十公里外远线。"], traffic: ["云冈石窟适合上午去。", "悬空寺、应县木塔更适合自驾或包车二选一。"], stayTips: ["建议住古城边，晚饭、夜景和第二天出发都方便。", "第一晚尽量别住太偏。"], mealAdvice: ["大同正餐可以抓烧麦、刀削面、铜火锅。", "浑源凉粉更适合搭配吃，不建议单独顶正餐。"], weather: ["春秋夜景风感强。", "冬天体感明显更冷，别轻装。"], clothing: ["防风外套和好走的鞋都很重要。", "夏天晚上也建议带一件外套。"], spotGuides: ["云冈重点是造像风格变化，不是只拍大佛。", "华严寺比很多人想象中更值得古建爱好者留时间。"], localWarnings: ["大同最怕贪心。", "转场多了，每个点都只看个皮毛。"], budget: buildBudgetTips(), feasibility: buildFeasibility(["大同", "云冈石窟", "大同古城"]), adjustButtons: ["我不想走太远", "今天下雨了", "想改成古建深度版", "只保市区版"] });
    },
    "晋中": () => {
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: transitMode ? "平遥古城半日顺路版" : "平遥古城主线 + 夜景 / 清晨二选一",
          keyword: "平遥最值的是古城系统，不是商业街",
          commute: "高铁到平遥后先入住再进城最舒服",
          intensity: easyMode ? "低" : "中",
          budget: "平遥短线预算主要看住哪里和晚饭怎么吃。",
          morning: transitMode ? "先处理行李，只保城墙 + 南大街主线。" : "上午先进古城主线，看城墙、票号、县衙，不要一上来只逛商业街。",
          lunch: "午饭先吃热菜 + 主食，平遥牛肉更适合尝鲜。",
          afternoon: "下午继续古城主线，时间不够时先保城墙和票号。",
          evening: "晚上留给古城夜景，能住一晚就比快闪值很多。",
          stay: "拖箱党住古城边缘最省心。",
          food: "去哪里吃：南大街、衙门街。吃什么：平遥牛肉、碗托、栲栳栳。怎么点：热菜 + 主食一定要补。",
          wear: "轻便好走的鞋最重要，石板路很费脚。",
          booking: "核心点位和城墙开放时间要先看。",
          why: "平遥真正有价值的是完整古城系统，不是单纯逛商业街。",
          coreStops: "城墙看格局，票号看商业逻辑，县衙看古代城市运行方式。",
          photoTip: "傍晚到入夜最出片。",
          skipTip: "可以放弃：重复感强的古风拍照店。",
          peopleNote: "平遥线最重要的是住得近、主线顺。",
          reminder: "拖着行李在石板路上乱走最耗体验。",
          badWeather: "雨天就加强票号、县衙等室内占比。",
          localTip: "平遥一天版最稳的排法，是城墙 + 票号 + 晚上留夜景。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: "平遥古城｜城墙 + 票号 + 夜景",
            keyword: "第一次来先把平遥主线看懂",
            commute: "高铁到平遥后先入住最省心",
            intensity: easyMode ? "低" : "中",
            budget: "平遥两天版的钱主要花在住一晚和值得的正餐上。",
            morning: "上午到平遥后先入住，再进古城走城墙和票号主线。",
            lunch: "午饭先吃热菜 + 主食，平遥牛肉更适合搭配，不适合单独顶正餐。",
            afternoon: "下午继续看县衙和主线院落，不要把时间先花在商业街。",
            evening: "晚上留给古城夜景，能住一晚就是平遥这条线的价值所在。",
            stay: "古城边缘最兼顾拖箱和夜景。",
            food: "去哪里吃：南大街、衙门街。吃什么：平遥牛肉、碗托、栲栳栳。怎么点：热菜 + 主食优先。",
            wear: "轻便好走的鞋最重要。",
            booking: "核心点位和夜间城墙时间先看。",
            why: "平遥最怕白天快闪，住一晚夜景和第二天清晨都会把体验拉开。",
            coreStops: "城墙、票号、县衙是第一天主线，先把系统看明白。",
            photoTip: "傍晚和入夜古城最出片。",
            skipTip: "可以放弃：第一天就把所有寺庙和大院全挂上。",
            peopleNote: "平遥第一天的价值就在夜景和住一晚。",
            reminder: "古城看起来轻松，实际比很多人想象中更费脚。",
            badWeather: "下雨就加强室内点位比例。",
            localTip: "真正会玩平遥的人，第一天一定把夜景留出来。"
          }),
          createDayPlan({
            day: "Day2",
            title: wantsAncient ? "双林寺 / 镇国寺｜古建补深日" : "双林寺 / 乔家大院 二选一｜顺路补充日",
            keyword: wantsAncient ? "第二天才是补古建和门道的时候" : "第二天只补一个顺路点，不再乱加",
            commute: driveFriendly ? "自驾或包车更顺" : "非自驾版只保一个点更稳",
            intensity: easyMode ? "低" : "中低",
            budget: "今天不靠加点位提高价值，靠顺路补一个真正值得的点。",
            morning: wantsAncient ? "上午去双林寺或镇国寺，古建爱好者更适合这样排。" : "上午在双林寺和乔家大院里二选一，只保一个最顺路的内容。",
            lunch: "午饭顺路解决，别把回太原或返程时间压太满。",
            afternoon: easyMode ? "下午直接收尾返程，不再加第二个远点。" : "下午按返程时间收，不再补第三个点。",
            evening: "返程或回住处收尾。",
            stay: "如果当天返程，就不再换酒店。",
            food: "去哪里吃：古城边或返程顺路馆子。吃什么：热面、热菜。怎么点：今天以顺路、热乎为主。",
            wear: "继续以舒服鞋为主。",
            booking: "第二天最重要的是返程时间别被自己压缩。",
            why: "平遥 2 天线真正值的是第二天只补一个顺路内容，而不是临时拼很多点。",
            coreStops: wantsAncient ? "今天就是古建补深日，只保一个最值得认真看的寺庙线。" : "今天只保一个顺路补点，不做补漏清单。",
            photoTip: "清晨古城和寺庙都更安静，拍照比中午舒服。",
            skipTip: "可以放弃：双林寺、镇国寺、乔家大院同天全塞。",
            peopleNote: "平遥第二天最值的是克制，而不是补完整度。",
            reminder: "别把第二天排成不停换点的赶场日。",
            badWeather: "天气不好时，更建议保古城室内和一个顺路寺庙。",
            localTip: "会排平遥 2 天的人，第二天通常只保一个补点。"
          })
        );
        if (appState.days === "3天2晚") dailyPlan.push(buildThreeDayTail("晋中", "古城清晨再走一段或顺路补一个小院落", "古城边缘"));
      }
      return personalizeResult({
        status: "ok", destination: appState.destination, title: `晋中${appState.days}平遥主线`, profile: "晋中最值的是把平遥古城、夜景和一到两个顺路补点排顺，不建议一天里又古城又大院又寺庙全都抓满。", routeNodes: ["晋中", "平遥古城", "双林寺"], tags: ["平遥", "晋商", appState.days], fitReason: ["晋中线最适合围绕平遥来排。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，适合把古城主线和夜景排明白。`], dailyPlan, avoid: ["这次不建议同天把双林寺、镇国寺、乔家大院全塞满。", "拖箱党不建议深拖进古城石板路。"], traffic: ["高铁到平遥后，先进住处再进城更舒服。", "1 天版不建议再外挂乔家大院。"], stayTips: ["想看夜景和清晨，最好住一晚。", "拖箱党更适合住古城边缘。"], mealAdvice: ["平遥牛肉更适合尝鲜。", "正餐补热菜和主食，体验会比只吃小吃舒服很多。"], weather: ["古城暴走比看起来更耗体力。", "下雨时石板路更滑，行程要收一点。"], clothing: ["轻便好走的鞋最重要。", "计划拍夜景时晚上加一件外套更稳。"], spotGuides: ["平遥重点是完整古城系统，不只是商业街。", "第一次来先看主线，再逛街。"], localWarnings: ["平遥最怕把时间都花在拍照店和商业街上。", "是否住一晚会很大程度决定体验。"], budget: buildBudgetTips(), feasibility: buildFeasibility(["晋中", "平遥古城", "双林寺"]), adjustButtons: ["我不想走太远", "今天下雨了", "想改成古建版", "只保古城版"] });
    },
    "忻州": () => {
      const faithMode = wantsFaith || wantsAncient;
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: transitMode ? "忻州古城 / 主商圈轻松版" : "五台山礼佛主线半压缩版",
          keyword: transitMode ? "中转也能稳稳收一条线" : "五台山不适合当天赶满",
          commute: transitMode ? "围绕住处短接最稳" : driveFriendly ? "包车或自驾更稳" : "非自驾版要主动减内容",
          intensity: easyMode ? "低" : "中",
          budget: "忻州短线重点在转场和住得稳。",
          morning: transitMode ? "只保忻州古城或主商圈一线，不拉五台山。" : "上午进入五台山台怀镇主线，只保一条寺庙线，不追全看完。",
          lunch: "中午先吃热饭，不在山里拖到太晚。",
          afternoon: transitMode ? "下午轻松收尾，不再开山路。" : "下午再保一到两个核心寺庙点，不为了完成度硬走。",
          evening: "晚上早点收，不把礼佛线排成夜里赶路。",
          stay: "五台山建议住一晚；纯中转版住主商圈更稳。",
          food: "去哪里吃：住处附近或台怀镇顺路馆子。吃什么：热汤面、家常热菜。怎么点：先稳妥热食。",
          wear: "防风外套、长裤、防滑鞋要备好。",
          booking: "五台山线更要把出发时间定早，不要磨到中午才进山。",
          why: "五台山这种线最怕赶，真正舒服的排法是只保一条礼佛主线。",
          coreStops: "只保显通寺、五爷庙这类主线核心，不追全寺庙打卡。",
          photoTip: "五台山和山里寺庙更适合安静时段，不值得为了照片一路狂赶。",
          skipTip: "可以放弃：同天又雁门关又五台山。",
          peopleNote: "礼佛线最重要的是住得稳、节奏慢、晚饭热。",
          reminder: "山里天气变化快，别按市区温度穿。",
          badWeather: "天气不好就主动压缩寺庙数量，不硬走山路。",
          localTip: "会排忻州的人，五台山通常都单独当成一条慢线。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: faithMode ? "五台山｜显通寺 + 五爷庙 + 台怀镇收口" : "忻州古城 + 雁门关轻量版",
            keyword: faithMode ? "礼佛线关键在慢，不在多" : "边塞线也别排成赶场",
            commute: faithMode ? (driveFriendly ? "包车或自驾更稳" : "非自驾更要主动减内容") : "顺路打车 + 少折返",
            intensity: easyMode ? "低" : "中",
            budget: "今天的钱应优先花在更顺的转场和住得稳上。",
            morning: faithMode ? "上午进五台山主线，先保显通寺和五爷庙，不追求全寺庙打卡。" : "上午看忻州古城或雁门关主线，先把边塞感立住。",
            lunch: "中午先吃热饭，不拖太晚。",
            afternoon: faithMode ? "下午继续台怀镇主线，状态一般就主动收线。" : "下午只补一个顺路点，不拉第二条远线。",
            evening: "晚上早点回住处收，不赶夜路。",
            stay: faithMode ? "五台山建议住一晚，长辈和礼佛线更要住得近。" : "住主商圈或古城附近最省心。",
            food: "去哪里吃：住处附近或景区顺路馆子。吃什么：热汤面、家常热菜。怎么点：先稳妥热食。",
            wear: "防风外套、长裤、防滑鞋都要备好。",
            booking: "礼佛线和山里线都别拖到太晚出发。",
            why: "忻州真正值的是把一条礼佛或边塞主线慢慢走明白，而不是两条线混排。",
            coreStops: faithMode ? "显通寺、五爷庙先保住，其他点有余力再补。" : "雁门关或古城只保一个核心主线。",
            photoTip: "山里和边塞景更适合早晚，白天中段风感和人流都更重。",
            skipTip: "可以放弃：同天五台山 + 雁门关双塞。",
            peopleNote: "忻州线最重要的是住稳、少夜路。",
            reminder: "天气、风感和山路会明显影响体验。",
            badWeather: "坏天气时主动收线，不硬拼山路。",
            localTip: "真正懂忻州的人，不会把五台山排成赶路线。"
          }),
          createDayPlan({
            day: "Day2",
            title: faithMode ? "五台山第二主线 / 轻收尾日" : "雁门关 / 忻州古城 二选一收尾",
            keyword: "第二天宁可留白，也别补太碎",
            commute: "围绕住处和返程顺路安排",
            intensity: easyMode ? "低" : "中低",
            budget: "第二天不靠加点位提高价值，靠节奏提高舒服度。",
            morning: faithMode ? "上午再保一到两个真正想看的寺庙点，不贪多。" : "上午在雁门关和忻州古城里二选一，只保一条顺路线。",
            lunch: "午饭顺路热食就够。",
            afternoon: "下午按返程时间收，不再拉长战线。",
            evening: "返程或回住处收尾。",
            stay: "当天返程通常不再换酒店。",
            food: "去哪里吃：住处附近或返程顺路片区。吃什么：热汤面、家常热菜。怎么点：今天以顺路为主。",
            wear: "继续以保暖、防滑为主。",
            booking: "山里和边塞版都要反推返程时间。",
            why: "忻州第二天最怕心态变成“还有空就再补一个”，最后把整条线搞累。",
            coreStops: "今天只保一个最值补点，不开新主线。",
            photoTip: "第二天不是专门拍照日，顺手留几张就够。",
            skipTip: "可以放弃：第二天再硬补第三条远线。",
            peopleNote: "第二天真正值的是收口，不是补数量。",
            reminder: "别让返程变成这条线里最狼狈的一段。",
            badWeather: "坏天气就直接压缩补点。",
            localTip: "会排忻州 2 天线的人，第二天都很克制。"
          })
        );
        if (appState.days === "3天2晚") dailyPlan.push(buildThreeDayTail("忻州", "古城再走一段或顺路补一个主点", "主商圈"));
      }
      return personalizeResult({
        status: "ok", destination: appState.destination, title: `忻州${appState.days}${faithMode ? "礼佛慢游线" : "边塞慢游线"}`, profile: faithMode ? "忻州这次更适合礼佛慢游版。重点不是看多少寺庙，而是住稳、走慢、少夜路。" : "忻州更适合围绕一条边塞或古城主线来排，不建议和五台山混成赶场线。", routeNodes: faithMode ? ["忻州", "五台山", "台怀镇寺庙线"] : ["忻州", "忻州古城", "雁门关"], tags: [faithMode ? "礼佛" : "边塞", "慢游", appState.days], fitReason: [faithMode ? "你这次更适合礼佛慢游方向。" : "忻州更适合一条边塞慢线。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合把一条主线慢慢走明白。`], dailyPlan, avoid: ["这次不建议五台山和雁门关同天双塞。", "山里和边塞线都不建议排太晚的夜路。"], traffic: ["五台山更适合包车或自驾。", "当天往返不建议排太满。"], stayTips: ["五台山建议住一晚。", "长辈和礼佛线更要住得近、住得稳。"], mealAdvice: ["山里吃饭别拖太晚。", "礼佛线不建议为了美食专门绕远。"], weather: ["山里体感更冷。", "雨天和大风天都要主动降低行程强度。"], clothing: ["防风外套、长裤、防滑鞋都要备好。", "带长辈时，保暖和补水优先级比拍照更高。"], spotGuides: ["五台山重点是节奏和礼佛氛围。", "别把它排成赶景点的一天。"], localWarnings: ["五台山最怕赶。", "长辈线和亲子线都要主动减内容。"], budget: buildBudgetTips(), feasibility: buildFeasibility(faithMode ? ["忻州", "五台山", "台怀镇寺庙线"] : ["忻州", "忻州古城", "雁门关"]), adjustButtons: ["我不想走太远", "今天下雨了", "想改成礼佛线", "只保古城版"] });
    },
    "临汾": () => {
      const riverMode = wantsMountain && driveFriendly;
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: riverMode ? "壶口瀑布单独主线半压缩版" : "广胜寺 + 洪洞大槐树顺路版",
          keyword: riverMode ? "壶口这类点值得单独当一天" : "晋南文化线更适合慢慢排顺",
          commute: riverMode ? "自驾或包车更稳" : "顺路打车 + 少折返",
          intensity: easyMode ? "低" : "中",
          budget: "临汾短线重点在更顺的交通和一顿稳妥正餐。",
          morning: riverMode ? "上午早点去壶口瀑布，不把景区压到下午人多时段。" : "上午先去广胜寺，先看真正有辨识度的古建和壁画线。",
          lunch: "中午先吃热饭，别拖太晚。",
          afternoon: riverMode ? "下午按体力收尾，不再加别的远点。" : "下午去洪洞大槐树，把根祖文化线补完整。",
          evening: "晚上回市区吃饭收尾，不再折返。",
          stay: "住临汾主商圈或第二天出发顺的区域最稳。",
          food: "去哪里吃：回城主商圈。吃什么：晋南面食、热菜、地方小吃搭配。怎么点：先正餐，再补尝鲜。",
          wear: riverMode ? "去壶口时注意防风和防滑。" : "舒服鞋 + 外套最实用。",
          booking: "壶口版更要早点出发，文化线则先看开放时间。",
          why: "临汾最怕把壶口和文化线全堆在一天，真正舒服的是只保一条主线。",
          coreStops: riverMode ? "壶口今天就是唯一主角。" : "广胜寺先看核心古建和最有价值的内容。",
          photoTip: "壶口或广胜寺都更适合早点到，下午容易拖疲劳。",
          skipTip: "可以放弃：同天壶口 + 广胜寺 + 洪洞全塞。",
          peopleNote: "临汾短线关键在主线清楚，不在数量。",
          reminder: "壶口和远线都不要排成顺手去一下的点。",
          badWeather: "天气不好时，更建议保文化线。",
          localTip: "临汾一天线最稳的排法，就是壶口和文化线二选一。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: riverMode ? "壶口瀑布｜整天只保这一个大点" : "广胜寺 + 洪洞大槐树｜临汾文化主线",
            keyword: riverMode ? "黄河线要单独成天" : "临汾第一天先把文化线看扎实",
            commute: riverMode ? "自驾或包车更稳" : "顺路打车 + 少折返",
            intensity: easyMode ? "中低" : "中",
            budget: riverMode ? "今天预算重点在交通和景区。" : "今天重点在顺路和一顿稳妥正餐。",
            morning: riverMode ? "上午早点出发去壶口瀑布，尽量把最好的体力留给核心观景段。" : "上午先去广胜寺，先看真正有辨识度的古建和重点内容。",
            lunch: "中午先吃热饭，不拖太晚。",
            afternoon: riverMode ? "下午按体力收尾，别再加第二远线。" : "下午去洪洞大槐树，把根祖文化线补完整。",
            evening: "晚上回市区吃饭收尾。",
            stay: "住临汾主商圈或第二天顺路出发的区域最稳。",
            food: "去哪里吃：临汾主商圈。吃什么：晋南面食、热菜、地方小吃搭配。怎么点：先保一顿完整正餐。",
            wear: riverMode ? "壶口线要防风、防滑。" : "舒服鞋 + 一件可增减外套最实用。",
            booking: "壶口版一定早点出发，文化线先看开放时间。",
            why: riverMode ? "壶口这种点最值的排法，就是整天只保它。" : "临汾第一天更适合先抓广胜寺和洪洞，不急着乱拉黄河远线。",
            coreStops: riverMode ? "壶口今天只保主观景线。" : "广胜寺先抓最有价值的古建和寺院主线。",
            photoTip: "黄河线和文化线都更适合早点进入状态。",
            skipTip: "可以放弃：同天再塞壶口 + 广胜寺 + 洪洞三连。",
            peopleNote: "临汾第一天关键在主线清楚。",
            reminder: "远线最大的问题是来回车程，不是景点本身。",
            badWeather: "坏天气时，更建议保文化线不保壶口。",
            localTip: "临汾 2 天线做得稳的人，第一天只保一条主线。"
          }),
          createDayPlan({
            day: "Day2",
            title: riverMode ? "广胜寺 / 洪洞大槐树 二选一收尾" : driveFriendly ? "壶口瀑布｜第二天只保黄河线" : "市区 / 顺路轻补日",
            keyword: riverMode ? "第二天用文化线收住整趟节奏" : driveFriendly ? "第二天才拉黄河远线更稳" : "第二天只保顺路补点",
            commute: driveFriendly ? "远线尽量早出发" : "围绕住处和返程顺路安排",
            intensity: easyMode ? "低" : "中",
            budget: "第二天不靠加点位提高价值，靠顺路和主线清楚提高体验。",
            morning: riverMode ? "上午在广胜寺和洪洞里二选一，只保一个顺路文化点。" : driveFriendly ? "上午早点去壶口瀑布，只保黄河主线。" : "上午只补一个顺路轻量点，不再拉远。",
            lunch: "午饭顺路热饭即可。",
            afternoon: "下午按返程时间收，不再补第三条远线。",
            evening: "返程或回住处收尾。",
            stay: "通常不再换酒店。",
            food: "去哪里吃：返程顺路片区。吃什么：热汤面、热菜。怎么点：今天以顺路为主。",
            wear: "继续以舒服鞋为主；黄河线注意防风。",
            booking: "最重要的是返程时间别被自己压缩。",
            why: "临汾第二天最怕的是心态变成“还有空就再补一个远线”，结果把整条线拉散。",
            coreStops: "今天只保一个最值补点，不开新战场。",
            photoTip: "第二天不是主拍照日，顺手留几张就够。",
            skipTip: "可以放弃：再加第三个远点。",
            peopleNote: "第二天的价值在收口，不在补数量。",
            reminder: "别让返程变成最赶的一段。",
            badWeather: "坏天气就直接压缩补点。",
            localTip: "会排临汾 2 天线的人，第二天通常都很克制。"
          })
        );
        if (appState.days === "3天2晚") dailyPlan.push(buildThreeDayTail("临汾", "广胜寺或老城顺路收口", "主商圈"));
      }
      return personalizeResult({
        status: "ok", destination: appState.destination, title: `临汾${appState.days}${riverMode ? "黄河风光线" : "文化主线"}`, profile: riverMode ? "如果你这次更想看黄河风光，临汾就该把壶口瀑布单独当成一整天，不建议和文化线乱拼。" : "临汾更适合先把广胜寺、洪洞大槐树这条文化主线排顺，再决定要不要补黄河远线。", routeNodes: riverMode ? ["临汾", "壶口瀑布", "广胜寺"] : ["临汾", "广胜寺", "洪洞大槐树"], tags: [riverMode ? "壶口" : "文化线", "晋南", appState.days], fitReason: [riverMode ? "你这次更像黄河风光方向。" : "你这次更适合晋南文化线。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合只保一条主线。`], dailyPlan, avoid: ["这次不建议同天壶口 + 广胜寺 + 洪洞三连。", "远线不建议排成顺手去一下。"], traffic: ["壶口这类线更适合自驾或包车。", "文化线更适合顺路打车 + 少折返。"], stayTips: ["住临汾主商圈或出发顺的区域最稳。"], mealAdvice: ["晋南线更适合先吃一顿稳妥热食。"], weather: ["黄河线和山风线体感会更凉。"], clothing: ["舒服鞋 + 外套是基础。"], spotGuides: ["广胜寺是晋南文化线里非常值得认真看的点。", "壶口这类点值得单独当成一天。"], localWarnings: ["临汾最怕两条线乱拼。"], budget: buildBudgetTips(), feasibility: buildFeasibility(riverMode ? ["临汾", "壶口瀑布", "广胜寺"] : ["临汾", "广胜寺", "洪洞大槐树"]), adjustButtons: ["我不想走太远", "今天下雨了", "想改成黄河线", "只保文化线"] });
    },
    "运城": () => {
      const saltMode = wantsPhoto || wantsMountain;
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: saltMode ? "盐湖 + 关帝庙 轻收尾版" : "解州关帝庙 + 永乐宫 晋南古建版",
          keyword: "运城一天要么看晋南古建，要么看盐湖风景，不混排更舒服",
          commute: driveFriendly ? "自驾或包车更从容" : "顺路打车 + 少折返",
          intensity: easyMode ? "低" : "中",
          budget: "运城短线关键是主线选对，不靠乱拉点堆完整。",
          morning: saltMode ? "上午先看盐湖主线，别急着再拉第二条古建线。" : "上午先去解州关帝庙，先把关公文化主线看明白。",
          lunch: "中午先吃热饭，别把晋南正餐吃成纯小吃。",
          afternoon: saltMode ? "下午补一个顺路文化点，不再开第三条线。" : "下午去永乐宫，重点看最有辨识度的内容，不再乱加点。",
          evening: "晚上回主商圈吃饭收尾。",
          stay: "住主商圈或第二天出发顺的区域最稳。",
          food: "去哪里吃：主商圈或景区回城顺路片区。吃什么：晋南面食、热菜、本地小吃。怎么点：先保正餐，再补尝鲜。",
          wear: saltMode ? "盐湖和风景线注意防晒、防风。" : "古建版以舒服鞋 + 外套为主。",
          booking: "景区开放时间先看，别把两个主点都压到下午。",
          why: "运城一天线最怕古建、盐湖、楼阁全塞满，选一条主线反而更完整。",
          coreStops: saltMode ? "今天重点是盐湖主线。" : "关帝庙和永乐宫先抓真正最有价值的部分。",
          photoTip: "盐湖和晋南古建都更适合早晚柔光。",
          skipTip: "可以放弃：同天再塞鹳雀楼、普救寺等第三远线。",
          peopleNote: "运城一天版关键在主线清楚。",
          reminder: "晋南点位之间别看着都顺，其实来回也会耗时间。",
          badWeather: "坏天气时更建议保古建线，少走纯风景线。",
          localTip: "会排运城的人，一天只保古建线或盐湖线其中一条。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: "解州关帝庙 + 永乐宫｜晋南古建和文化主线",
            keyword: "先把运城最有代表性的古建主线抓住",
            commute: driveFriendly ? "自驾 / 包车更顺" : "顺路打车 + 少折返",
            intensity: easyMode ? "低" : "中",
            budget: "今天的钱主要花在更顺的转场和一顿稳妥正餐上。",
            morning: "上午先去解州关帝庙，先看关公文化最有代表性的主线内容。",
            lunch: "中午先吃热饭，不拖太晚。",
            afternoon: "下午去永乐宫，重点看最值得认真看的内容，不为完成度乱加。",
            evening: "晚上回运城市区吃饭收尾。",
            stay: "住运城主商圈最稳，第二天无论走盐湖还是返程都方便。",
            food: "去哪里吃：运城主商圈。吃什么：晋南面食、热菜、小吃搭配。怎么点：先保正餐。",
            wear: "舒服鞋 + 外套最实用。",
            booking: "两个主点的开放时间要提前看。",
            why: "运城第一天更适合先把关帝庙和永乐宫排顺，这条古建线比乱拼风景点更完整。",
            coreStops: "关帝庙和永乐宫都先抓最有辨识度的主体内容。",
            photoTip: "晋南古建更适合早晚柔和光线。",
            skipTip: "可以放弃：第一天再硬补盐湖和鹳雀楼。",
            peopleNote: "运城第一天最值的是古建主线，不是数量。",
            reminder: "晋南线别看点位名字熟，真正耗的是转场和补点欲望。",
            badWeather: "天气一般时古建线依然更稳。",
            localTip: "会排运城 2 天的人，第一天通常先保古建主线。"
          }),
          createDayPlan({
            day: "Day2",
            title: saltMode ? "盐湖 + 主商圈轻收尾" : "盐湖 / 鹳雀楼 二选一顺路补充日",
            keyword: "第二天只保一个风景向内容，不再重开古建线",
            commute: driveFriendly ? "自驾更从容" : "顺路打车，不拉第三条远线",
            intensity: easyMode ? "低" : "中低",
            budget: "今天不靠加点位提高价值，靠顺路和节奏提高体验。",
            morning: saltMode ? "上午去盐湖，把风景线主角看明白。" : "上午在盐湖和鹳雀楼里二选一，只保一个最顺路内容。",
            lunch: "午饭顺路热食即可。",
            afternoon: "下午按返程时间收尾，不再拉第三远线。",
            evening: "返程或回主商圈收尾。",
            stay: "通常不再换酒店。",
            food: "去哪里吃：返程顺路主商圈。吃什么：热汤面、家常热菜。怎么点：顺路、热乎最重要。",
            wear: "盐湖风景线注意防晒和风感。",
            booking: "返程时间要反推，别让第二天过满。",
            why: "运城第二天最怕的是昨天看完古建，今天又想盐湖、鹳雀楼、普救寺一起补。",
            coreStops: "今天只保一个风景主角，不开新古建线。",
            photoTip: "盐湖和楼阁风景更适合早晚。",
            skipTip: "可以放弃：第二天再临时补第三条远线。",
            peopleNote: "运城两天版最重要的是古建和风景分天走。",
            reminder: "第二天别让“来都来了”把路线拖散。",
            badWeather: "风景线天气不好时直接压缩或改回市区。",
            localTip: "真正舒服的运城 2 天线，第二天通常只保一个风景方向。"
          })
        );
        if (appState.days === "3天2晚") dailyPlan.push(buildThreeDayTail("运城", "主商圈再逛一段或顺路补一个小点", "主商圈"));
      }
      return personalizeResult({
        status: "ok", destination: appState.destination, title: `运城${appState.days}${saltMode ? "古建 + 盐湖线" : "晋南古建线"}`, profile: "运城最值的是把关帝庙、永乐宫这条晋南古建主线排顺，再决定是否单独补盐湖或风景点，不建议一天里古建和风景全混排。", routeNodes: saltMode ? ["运城", "解州关帝庙", "盐湖"] : ["运城", "解州关帝庙", "永乐宫"], tags: ["晋南", "古建", appState.days], fitReason: ["运城更适合古建主线优先。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合古建和风景分天走。`], dailyPlan, avoid: ["这次不建议同天再塞盐湖、鹳雀楼、普救寺多条远线。"], traffic: ["运城更适合顺路打车或自驾。"], stayTips: ["住运城主商圈最稳。"], mealAdvice: ["运城更适合先保一顿完整晋南正餐。"], weather: ["风景线注意防晒和风感。"], clothing: ["舒服鞋 + 外套最实用。"], spotGuides: ["关帝庙和永乐宫是运城古建主线的核心。"], localWarnings: ["运城最怕古建和风景乱拼。"], budget: buildBudgetTips(), feasibility: buildFeasibility(saltMode ? ["运城", "解州关帝庙", "盐湖"] : ["运城", "解州关帝庙", "永乐宫"]), adjustButtons: ["我不想走太远", "今天下雨了", "想改成盐湖版", "只保古建版"] });
    },
    "晋城": () => {
      const mountainMode = wantsMountain && driveFriendly;
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: mountainMode ? "王莽岭单独主线半压缩版" : "皇城相府 + 玉皇庙 顺路版",
          keyword: mountainMode ? "山地风景值得单独成线" : "晋城更适合古堡古建主线",
          commute: mountainMode ? "自驾或包车更稳" : "顺路打车 + 少折返",
          intensity: easyMode ? "低" : "中",
          budget: "晋城短线关键是主线选对，不靠乱拉点。",
          morning: mountainMode ? "上午早点去王莽岭，把最好的体力留给山景主线。" : "上午先去皇城相府，把晋城最代表性的古堡线看明白。",
          lunch: "中午先吃热饭，不拖太晚。",
          afternoon: mountainMode ? "下午按体力收尾，不再加第二条远线。" : "下午去玉皇庙，补一条更像门道的古建线。",
          evening: "晚上回市区吃饭收尾。",
          stay: "住主商圈或第二天出发顺的区域最稳。",
          food: "去哪里吃：主商圈或回城顺路片区。吃什么：热菜、刀削面、家常正餐。怎么点：先保一顿正餐。",
          wear: mountainMode ? "山地线注意防滑、防风。" : "古堡古建线以舒服鞋为主。",
          booking: "山地线一定早点出发，古建线先看开放时间。",
          why: "晋城一天版最怕古堡、山地、夜游全都想碰，选一条主线反而更值。",
          coreStops: mountainMode ? "今天只保王莽岭主线。" : "皇城相府先抓主线，再补玉皇庙门道。",
          photoTip: "王莽岭和古堡都更适合早晚光线。",
          skipTip: "可以放弃：同天再塞司徒小镇或第二远线。",
          peopleNote: "晋城一天版关键在主线清楚。",
          reminder: "山地和古堡线都别被自己补点欲望拖散。",
          badWeather: "天气不好时更建议保古堡古建线。",
          localTip: "晋城一天版最稳的排法，是古堡线和山地线二选一。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: "皇城相府 + 玉皇庙｜晋城古堡古建主线",
            keyword: "先把晋城最有辨识度的主线抓住",
            commute: "顺路打车 + 少折返最稳",
            intensity: easyMode ? "低" : "中",
            budget: "今天的钱优先花在更顺的转场和一顿稳妥正餐上。",
            morning: "上午先看皇城相府，先把古堡和宅院系统看明白。",
            lunch: "中午先吃热饭，不拖太晚。",
            afternoon: "下午去玉皇庙或顺路古建点，古建爱好者这一天会更有收获。",
            evening: "晚上回主商圈吃饭收尾。",
            stay: "住主商圈最稳，晚饭和第二天出发都方便。",
            food: "去哪里吃：主商圈或回城顺路片区。吃什么：热菜、刀削面、家常正餐。怎么点：先保正餐。",
            wear: "舒服鞋 + 外套最实用。",
            booking: "皇城相府、玉皇庙开放时间要先看。",
            why: "晋城第一天更适合先保古堡和古建主线，不急着拉山地远线。",
            coreStops: "皇城相府先看完整宅院格局，玉皇庙再补门道。",
            photoTip: "古堡和古建傍晚更有层次。",
            skipTip: "可以放弃：第一天再硬加王莽岭。",
            peopleNote: "晋城第一天的价值在把古堡和古建看扎实。",
            reminder: "别把第一天排成古堡、山地、夜游三合一。",
            badWeather: "天气不好时古堡古建线依旧更稳。",
            localTip: "会排晋城的人，第一天通常先抓皇城相府主线。"
          }),
          createDayPlan({
            day: "Day2",
            title: mountainMode ? "王莽岭｜第二天只保山地主线" : "司徒小镇 / 市区轻补日",
            keyword: mountainMode ? "山景单独成天才有价值" : "第二天只保一个顺路轻补方向",
            commute: mountainMode ? "自驾或包车更顺" : "顺路打车即可",
            intensity: easyMode ? "低" : "中",
            budget: "今天不靠加点位提高价值，靠顺路和节奏提高体验。",
            morning: mountainMode ? "上午早点去王莽岭，只保山景主线。" : "上午补司徒小镇或市区顺路内容，只保一个轻量点。",
            lunch: "午饭顺路热食即可。",
            afternoon: "下午按返程时间收尾，不再开第三条远线。",
            evening: "返程或回主商圈收尾。",
            stay: "通常不再换酒店。",
            food: "去哪里吃：返程顺路馆子。吃什么：热菜、热面。怎么点：今天顺路、热乎最重要。",
            wear: mountainMode ? "山地线注意防滑和风感。" : "继续以舒服鞋为主。",
            booking: "返程时间要提前反推。",
            why: mountainMode ? "王莽岭这类山地线最值的是单独成一天，不和古堡混排。" : "第二天最怕觉得还有空就再加一条远线。",
            coreStops: mountainMode ? "今天只保王莽岭主线。" : "今天只保一个轻量补点。",
            photoTip: "山景更适合上午，轻补版顺手拍就够。",
            skipTip: "可以放弃：第二天再硬补第二条远线。",
            peopleNote: "第二天的价值在收口，不在补满。",
            reminder: "别让返程变成最赶的一段。",
            badWeather: "天气不好时山地线直接压缩或改市区。",
            localTip: "晋城 2 天版真正舒服的排法，是古堡和山地分天走。"
          })
        );
        if (appState.days === "3天2晚") dailyPlan.push(buildThreeDayTail("晋城", "玉皇庙或市区老街收口", "主商圈"));
      }
      return personalizeResult({
        status: "ok", destination: appState.destination, title: `晋城${appState.days}${mountainMode ? "古堡 + 山地线" : "古堡古建线"}`, profile: "晋城更适合先抓皇城相府和玉皇庙这条主线，如果你是山地或拍照方向，再把王莽岭单独拉成一天，不建议乱混。", routeNodes: mountainMode ? ["晋城", "皇城相府", "王莽岭"] : ["晋城", "皇城相府", "玉皇庙"], tags: ["古堡", "古建", appState.days], fitReason: ["晋城更适合古堡古建主线优先。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，适合把古堡和山地分天走。`], dailyPlan, avoid: ["这次不建议皇城相府、玉皇庙、王莽岭同天全塞。"], traffic: ["山地线更适合自驾或包车。"], stayTips: ["住主商圈最稳。"], mealAdvice: ["古堡古建线更适合先保一顿稳妥正餐。"], weather: ["山地线注意风感和天气变化。"], clothing: ["舒服鞋最重要。"], spotGuides: ["皇城相府和玉皇庙更适合放在同一条主线里。"], localWarnings: ["晋城最怕古堡和山地混成赶场线。"], budget: buildBudgetTips(), feasibility: buildFeasibility(mountainMode ? ["晋城", "皇城相府", "王莽岭"] : ["晋城", "皇城相府", "玉皇庙"]), adjustButtons: ["我不想走太远", "今天下雨了", "想改成山景版", "只保古堡版"] });
    },
    "吕梁": () => {
      const riverMode = wantsMountain || wantsPhoto;
      const townStay = longStay && !transitMode;
      const dailyPlan = [];
      dailyPlan.push(createDayPlan({
        day: longStay ? "Day1" : "推荐",
        title: riverMode ? "碛口古镇 + 黄河视角线｜先把黄河主线抓住" : "碛口古镇慢逛线｜把古镇节奏排顺",
        keyword: riverMode ? "黄河视角和古镇要分主次，不乱切" : "吕梁最值的是古镇慢慢走，不是赶点",
        commute: driveFriendly ? "自驾更从容，黄河视角线更成立" : "非自驾别把黄河视角点拉得很散",
        intensity: easyMode ? "低" : "中",
        budget: riverMode ? "今天的钱更应该花在顺路转场和早点出发上。" : "古镇慢游版更适合把钱花在住得顺和吃得稳上。",
        morning: riverMode ? "上午先看碛口古镇最核心的一段，再尽早去黄河视角线，不要拖到下午才出发。" : "上午先看碛口古镇主线，先抓码头、老街、黄河边这条骨架，不要一上来就钻满巷子。",
        lunch: riverMode ? "中午先吃热饭再去黄河方向，不要空着肚子赶景。" : "午饭就在古镇顺路馆子解决，先保热饭。",
        afternoon: riverMode ? "下午只保一个黄河风情视角或顺路观景段，看完就收，不再补第二条远线。" : "下午留给古镇慢逛、看黄河边生活感，状态好再补一个顺路黄河视角。",
        evening: townStay ? "晚上留在古镇收尾，天黑后的古镇适合慢慢走，不适合再开车赶远路。" : "晚上早点收，别把吕梁排成夜里还在折返的线。",
        stay: townStay ? "住碛口古镇里或古镇边最值，第二天清晨再看一段会比当天来回完整很多。" : "如果不住古镇，就住离石主商圈或返程顺路位置，关键是别来回折返。",
        food: "去哪里吃：碛口古镇顺路馆子或离石主商圈。吃什么：黄河沿线家常热菜、热汤面、顺路小吃。怎么点：先保一顿稳妥热饭，不要把一天都吃成零散小吃。",
        wear: "舒服鞋和外套都要带，早晚风感会更明显。",
        booking: "吕梁这条线最重要的不是预约，而是出发时间和回程时间别压得太死。",
        why: riverMode ? "吕梁真正值的是古镇和黄河视角慢慢接起来，不是今天古镇、明天又开很多无关远线。" : "古镇慢游版最值的是节奏对，不是把附近能去的点都列一遍。",
        coreStops: riverMode ? "碛口古镇是入口，黄河视角只保一个最值的顺路方向。" : "今天核心就是碛口古镇主线，黄河只做背景和顺路补充。",
        photoTip: "黄河和古镇都更适合早晚柔光，正午不值得为了拍照再折返一次。",
        skipTip: "可以放弃：同天再硬塞红色点、山里点或第二条黄河远线。",
        peopleNote: easyMode ? "带长辈或孩子时，吕梁线要主动减内容，古镇慢走比补点更重要。" : "吕梁版最重要的是慢和顺，不是完成度。",
        reminder: "非自驾版不要把黄河沿线点拉太散，真正累人的不是景点，是来回找车和折返。",
        badWeather: "天气不好时，把重心压回碛口古镇主线，黄河视角线只留一个顺路点。",
        localTip: "会排吕梁的人，通常只保碛口主线，再看天气和时间补一个黄河视角。"
      }));
      if (longStay) {
        dailyPlan.push(createDayPlan({
          day: "Day2",
          title: townStay ? "古镇清晨 + 黄河顺路补点 / 返程" : "黄河风情轻补日 / 顺路返程",
          keyword: townStay ? "住古镇的价值在第二天清晨，不在再开新线" : "第二天只保一个顺路收口",
          commute: "围绕返程顺路安排",
          intensity: "低",
          budget: "今天以收尾为主。",
          morning: townStay ? "上午先把昨晚没来得及看的古镇清晨一段走完，再决定是否补一个顺路黄河视角。" : "上午只补一个顺路黄河视角或古镇没看够的一段。",
          lunch: "午饭顺路解决。",
          afternoon: "按返程时间收尾。",
          evening: "返程。",
          stay: "通常不再换酒店。",
          food: "去哪里吃：顺路馆子。吃什么：稳妥热食即可。",
          wear: "继续以舒服和保暖为主。",
          booking: "最重要的是返程时间。",
          why: "吕梁第二天最怕硬补远线，把整条慢线排成赶路。",
          coreStops: "今天只保一个轻补点。",
          photoTip: "顺手拍就够。",
          skipTip: "可以放弃：第二天再开新远线。",
          peopleNote: "第二天的价值在慢慢收口。",
          reminder: "别让返程变成最赶的一段。",
          badWeather: "天气不好就直接压缩补点。",
          localTip: "吕梁 2 天线通常都很克制。"
        }));
      }
      return personalizeResult({
        status: "ok", destination: appState.destination, title: `吕梁${appState.days}${riverMode ? "黄河古镇线" : "碛口慢游线"}`, profile: riverMode ? "吕梁这次更适合把碛口古镇和黄河视角线排成一条慢线。重点不是点多，而是把古镇、黄河和住宿节奏接顺。" : "吕梁真正值的是碛口古镇慢慢走。先把古镇主线和黄河边生活感看明白，比乱补远点有用得多。", routeNodes: ["吕梁", "碛口古镇", "黄河风情"], tags: [riverMode ? "黄河视角" : "古镇慢游", "少折返", appState.days], fitReason: [riverMode ? "你这次更像黄河视角方向，系统会把古镇和黄河分主次排顺。" : "吕梁更适合把古镇主线看扎实，不建议排成碎片化打卡。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合黄河古镇慢线。`], dailyPlan, avoid: ["这次不建议同天再硬补多条远线。", "这次不建议把黄河线排成一路赶观景台的玩法。"], traffic: [driveFriendly ? "自驾版更适合补一个黄河视角点。" : "非自驾版更适合把重点压回碛口古镇主线。", "古镇线最怕晚出发，真正浪费的是来回折返。"] , stayTips: [townStay ? "住古镇里或古镇边，第二天清晨再走一段最值。" : "不住古镇时，住离石主商圈或返程顺路位置更稳。", "吕梁版关键不是住最贵，而是别把自己住到第二天还得大折返。"], mealAdvice: ["先保热饭，不要把一天都吃成零散小吃。", "古镇顺路馆子比为了网红店来回绕更实用。"], weather: ["黄河线早晚风感明显。", "坏天气时先保古镇主线，黄河视角主动收缩。"], clothing: ["外套和舒服鞋都要带。", "黄河边风大时，保暖比拍照更重要。"], spotGuides: ["碛口古镇重点是码头、老街和黄河边的整体节奏。", "黄河视角线只保一个最值方向，别到处沾一点。"], localWarnings: ["吕梁最怕赶。", "这条线最容易被低估的不是景点，而是折返和出发太晚。"], budget: buildBudgetTips(), feasibility: buildFeasibility(["吕梁", "碛口古镇", "黄河风情"]), adjustButtons: ["我不想走太远", "今天下雨了", "想改成黄河线", "只保古镇版"] });
    },
    "朔州": () => {
      const towerOnlyMode = !driveFriendly || transitMode || easyMode;
      const dailyPlan = [];
      dailyPlan.push(createDayPlan({
        day: longStay ? "Day1" : "推荐",
        title: towerOnlyMode ? "应县木塔主线｜先把朔州核心看明白" : "应县木塔 + 广武长城｜木塔边塞主线",
        keyword: towerOnlyMode ? "非自驾或省力版，先保木塔最值" : "朔州最值的是木塔和边塞感，但不能乱混",
        commute: towerOnlyMode ? "围绕应县木塔做顺路安排更稳" : "自驾或包车更适合木塔 + 边塞分段走",
        intensity: easyMode ? "低" : "中",
        budget: towerOnlyMode ? "朔州短线的钱更应该花在顺路交通上，不靠乱加点堆价值。" : "朔州线更适合把钱花在更顺的转场上。",
        morning: "上午先去应县木塔，先把最核心的地标看明白。",
        lunch: "中午顺路热饭即可。",
        afternoon: towerOnlyMode ? "下午只补一个顺路的朔州古城 / 崇福寺 / 市区内容，不再拉边塞远线。" : "下午去广武长城或边塞方向，只保一条顺路线。",
        evening: "晚上按返程或住处节奏收尾。",
        stay: towerOnlyMode ? "住朔州主商圈或返程顺路区域最稳，不建议为了边塞线住太偏。" : "住主商圈或第二天出发更顺的区域最稳。",
        food: "去哪里吃：朔州主商圈、应县返城顺路馆子。吃什么：热汤面、羊杂、家常热菜。怎么点：先保热饭，不要空着肚子赶边塞线。",
        wear: "防风外套和舒服鞋都要带。",
        booking: "边塞线更要早点出发。",
        why: towerOnlyMode ? "朔州真正值的是先把应县木塔看扎实。非自驾、带长辈或时间不宽时，边塞远线通常会把整天拖散。" : "朔州最值的是应县木塔 + 边塞感，但一定要把木塔和边塞分主次，不建议乱加外围点。",
        coreStops: towerOnlyMode ? "应县木塔今天是绝对主角，下午只做一个顺路补点。" : "应县木塔今天是绝对主角，边塞方向只补一条顺路线。",
        photoTip: "木塔和边塞更适合早晚柔光。",
        skipTip: "可以放弃：同天再硬补多个边塞远点，或者木塔看完又临时改去第二条外线。",
        peopleNote: easyMode ? "带长辈或孩子时，朔州更适合木塔主线 + 一个顺路补点。" : "朔州线关键在顺路，不在数量。",
        reminder: "边塞线风感更强，别轻装；非自驾版别低估往返时间。",
        badWeather: "坏天气时把重点压回应县木塔主线，边塞方向主动收掉。",
        localTip: "朔州最稳的排法，就是先保应县木塔，再看体力和交通决定要不要补边塞。"
      }));
      if (longStay) {
        dailyPlan.push(createDayPlan({
          day: "Day2",
          title: towerOnlyMode ? "朔州古城 / 崇福寺 轻补日" : "广武长城 / 边塞感收尾日",
          keyword: towerOnlyMode ? "第二天只保一个市区或顺路补点" : "边塞线第二天也只保一条主线",
          commute: towerOnlyMode ? "市区顺路打车即可" : "自驾或包车更顺",
          intensity: "低",
          budget: "今天以顺路收尾为主。",
          morning: towerOnlyMode ? "上午只保朔州古城或崇福寺一个主点，不重开大转场。" : "上午去广武长城或边塞主线，把边塞感单独排成半天。",
          lunch: "中午顺路热饭即可。",
          afternoon: "下午按返程时间收尾，不再补新的远点。",
          evening: "返程。",
          stay: "通常不再换酒店。",
          food: "去哪里吃：返程顺路馆子。吃什么：热面、热菜。怎么点：顺路、热乎最重要。",
          wear: "继续以防风和舒服鞋为主。",
          booking: "边塞线要反推返程时间。",
          why: towerOnlyMode ? "朔州第二天最怕觉得还有空就去边塞，最后整天都耗在路上。" : "边塞线如果不单独成半天，通常会把应县木塔那天也拖坏。",
          coreStops: towerOnlyMode ? "今天只保一个轻补点。" : "今天只保一条边塞主线。",
          photoTip: "边塞更适合上午，市区补点顺手拍就够。",
          skipTip: "可以放弃：第二天再硬补第二个边塞远点。",
          peopleNote: "第二天的价值在收口，不在补满。",
          reminder: "别让返程变成整趟最赶的一段。",
          badWeather: "天气不好时直接压缩边塞线。",
          localTip: "会排朔州 2 天线的人，第二天通常都很克制。"
        }));
      }
      return personalizeResult({
        status: "ok", destination: appState.destination, title: `朔州${appState.days}${towerOnlyMode ? "应县木塔主线" : "木塔边塞线"}`, profile: towerOnlyMode ? "朔州这次更适合围绕应县木塔做一条省力主线。先把木塔看明白，再补一个顺路轻量点，会比硬拉边塞远线更落地。" : "朔州最适合围绕应县木塔和边塞主线来排，但边塞线一定要和木塔分主次，不建议一天里乱拉很多外围远点。", routeNodes: towerOnlyMode ? ["朔州", "应县木塔", "朔州古城"] : ["朔州", "应县木塔", "广武长城"], tags: [towerOnlyMode ? "省力版" : "边塞", "木塔", appState.days], fitReason: [towerOnlyMode ? "你这次更适合先把应县木塔看扎实，远线主动收掉会更顺。" : "朔州最值的是应县木塔 + 一条边塞感主线。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合木塔优先、远线克制。`], dailyPlan, avoid: ["这次不建议同天再硬补多个边塞远点。", towerOnlyMode ? "这次不建议为了凑完整度硬拉广武长城。" : "这次不建议木塔、广武和更多边塞点同天全塞。"].filter(Boolean), traffic: [towerOnlyMode ? "非自驾或带长辈时，更适合把重点压回应县木塔主线。" : "应县木塔 + 广武更适合自驾或包车。", "朔州最怕低估往返时间，真正累人的通常是路。"], stayTips: [towerOnlyMode ? "住朔州主商圈或返程顺路区域最稳。" : "住主商圈或第二天出发顺的区域最稳。", "边塞线不值得为了靠近某个远点把自己住得太偏。"], mealAdvice: ["边塞线更适合先保一顿热饭。", "应县木塔看完后，先补热菜和热汤面再走下一段会舒服很多。"], weather: ["边塞线风感强。", "坏天气版更适合只保木塔主线。"], clothing: ["防风外套和舒服鞋都要带。", "边塞线别穿轻薄拍照鞋。"], spotGuides: ["应县木塔就是朔州主线核心。", "边塞方向只保一条顺路线，不要到处沾一点。"], localWarnings: ["朔州最怕把边塞线排碎。", "朔州短线最容易出问题的地方，是木塔看完后又临时加远线。"], budget: buildBudgetTips(), feasibility: buildFeasibility(towerOnlyMode ? ["朔州", "应县木塔", "朔州古城"] : ["朔州", "应县木塔", "广武长城"]), adjustButtons: ["我不想走太远", "今天下雨了", "想改成边塞线", "只保木塔版"] });
    },
    "阳泉": () => {
      const passMode = !driveFriendly || transitMode || easyMode;
      const dailyPlan = [];
      dailyPlan.push(createDayPlan({
        day: longStay ? "Day1" : "推荐",
        title: passMode ? "娘子关主线｜把最值的轻周边看明白" : "娘子关 + 藏山｜阳泉轻周边线",
        keyword: passMode ? "阳泉短线最值的是先保娘子关" : "阳泉更适合轻周边，但要分主次",
        commute: driveFriendly ? "自驾更省心，双点版更成立" : "非自驾更适合只保娘子关主线",
        intensity: easyMode ? "低" : "中低",
        budget: passMode ? "阳泉短线更适合轻量安排，不靠加点位提高价值。" : "双点版的钱更应该花在更顺的转场上。",
        morning: "上午先去娘子关，先把最有代表性的关隘主线看明白。",
        lunch: "中午顺路吃热饭，不拖太晚。",
        afternoon: passMode ? "下午继续娘子关主线慢走，或只补一个顺路轻量点，不再拉第二条大线。" : "下午去藏山或只保一个顺路补点，不再拉第三条线。",
        evening: "晚上按返程或住处节奏收尾。",
        stay: passMode ? "住主商圈或返程顺路区域最稳，不建议为了轻周边线住太偏。" : "住主商圈或顺路区域最稳。",
        food: "去哪里吃：娘子关返城顺路馆子或主商圈。吃什么：热汤面、家常热菜、顺路小馆。怎么点：以稳妥热食为主。",
        wear: "舒服鞋 + 一件外套最实用。",
        booking: "短途周边线也别拖到太晚出发。",
        why: passMode ? "阳泉真正有用的排法，是先把娘子关主线看明白。非自驾、带长辈或时间短时，硬加藏山通常只会把节奏拖散。" : "阳泉真正适合的是轻周边，但娘子关和藏山也要分主次，不能排成赶场。",
        coreStops: passMode ? "娘子关今天是唯一主角，下午只做顺路补充。" : "娘子关今天是主线核心，藏山只是顺路补充。",
        photoTip: "关隘和山体更适合早晚光线。",
        skipTip: "可以放弃：同天再硬补更多周边小点，或者娘子关看完又临时加第二条外线。",
        peopleNote: easyMode ? "带长辈或孩子时，阳泉更适合只保娘子关主线。" : "阳泉线最重要的是轻和顺路。",
        reminder: "短途线最怕自己贪多，结果看起来轻松实际很散。",
        badWeather: "天气不好时，把重心压回娘子关一个主点就够。",
        localTip: "阳泉最舒服的玩法就是娘子关主线 + 一个顺路补点。"
      }));
      if (longStay) {
        dailyPlan.push(createDayPlan({
          day: "Day2",
          title: passMode ? "主商圈轻补 / 顺路返程日" : "藏山 / 市区收尾日",
          keyword: passMode ? "第二天继续轻量，不重开远线" : "第二天只保一个顺路补点",
          commute: "围绕返程顺路安排",
          intensity: "低",
          budget: "今天以收尾为主。",
          morning: passMode ? "上午只补一个顺路市区内容或娘子关没走够的一小段。" : "上午去藏山或一个顺路轻量点，只保一个主角。",
          lunch: "午饭顺路解决。",
          afternoon: "按返程时间收尾。",
          evening: "返程。",
          stay: "通常不再换酒店。",
          food: "去哪里吃：返程顺路馆子。吃什么：热汤面、热菜。怎么点：顺路、热乎最重要。",
          wear: "继续以舒服鞋和外套为主。",
          booking: "返程时间提前反推。",
          why: passMode ? "阳泉第二天最怕觉得还有空就再开一条周边远线，结果整条轻线被拖散。" : "双点版第二天只保一个顺路点，会比到处补更实用。",
          coreStops: "今天只保一个轻补点。",
          photoTip: "顺手拍就够，不值得为照片折返远路。",
          skipTip: "可以放弃：第二天再硬补更多周边小点。",
          peopleNote: "第二天的价值在收口，不在补满。",
          reminder: "别让返程变成最赶的一段。",
          badWeather: "天气不好时直接压缩补点。",
          localTip: "会排阳泉 2 天线的人，第二天通常都很轻。"
        }));
      }
      return personalizeResult({
        status: "ok", destination: appState.destination, title: `阳泉${appState.days}${passMode ? "娘子关主线" : "轻周边线"}`, profile: passMode ? "阳泉这次更适合围绕娘子关做一条省力主线。先把最有代表性的关隘内容看明白，再补一个顺路轻点，会比硬拉多点更有用。" : "阳泉更适合围绕娘子关和一条轻周边线来排，但轻周边也要分主次，不建议把短线玩成高密度赶场。", routeNodes: passMode ? ["阳泉", "娘子关", "主商圈收尾"] : ["阳泉", "娘子关", "藏山"], tags: [passMode ? "省力版" : "轻周边", "娘子关", appState.days], fitReason: [passMode ? "你这次更适合先保娘子关主线，别把周边点拉得太散。" : "阳泉更适合短途轻周边，但也要控制节奏。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合轻和顺路的安排。`], dailyPlan, avoid: ["这次不建议同天再补很多零碎周边点。", passMode ? "这次不建议为了凑完整度硬塞藏山。" : "这次不建议娘子关、藏山之外再补第三条周边线。"].filter(Boolean), traffic: [passMode ? "非自驾或省力版更适合把重点压回娘子关主线。" : "轻周边双点版更适合自驾或顺路打车。", "阳泉短线真正怕的不是点少，而是自己把路线玩散。"], stayTips: ["住主商圈或顺路区域最稳。", "轻周边线不值得为了某个点把自己住到太偏。"], mealAdvice: ["短途线更适合先保一顿稳妥热饭。", "返城后吃一顿完整热食，会比一路找零散小吃更舒服。"], weather: ["山体和关隘版更要注意风感。", "天气不好时更适合只保娘子关主线。"], clothing: ["舒服鞋 + 外套最实用。", "雨天和大风天更要避免穿滑底鞋。"], spotGuides: ["娘子关就是阳泉短线的主角。", "藏山更适合当第二天或双点版补充，不适合硬塞。"], localWarnings: ["阳泉最怕短线贪多。", "轻周边最常见的问题不是景点不够，而是自己临时补点太多。"], budget: buildBudgetTips(), feasibility: buildFeasibility(passMode ? ["阳泉", "娘子关", "主商圈收尾"] : ["阳泉", "娘子关", "藏山"]), adjustButtons: ["我不想走太远", "今天下雨了", "想改成山景版", "只保娘子关版"] });
    }
  };

  return guides[destination] ? guides[destination]() : null;
}

function buildCityResult() {
  if (appState.destination === "长治") {
    return buildChangzhiResult();
  }

  const concreteCityResult = buildConcreteCityResult(appState.destination);
  if (concreteCityResult) {
    return concreteCityResult;
  }

  const playbook = cityPlaybook[appState.destination] || {
    title: `${appState.destination} 城市定制线`,
    routeNodes: [appState.destination],
    tags: ["城市线", appState.days],
    stayTips: ["住主商圈或交通方便的区域，比住最便宜的更重要。"],
    mealAdvice: ["先保一顿正餐，再补小吃。"],
    weather: ["按当季带薄外套和舒服好走的鞋。"],
    clothing: ["城市线也别穿纯拍照鞋。"],
    traffic: ["单城市以少折返、少拖行李、少换乘为优先。"],
    spotGuides: ["先看代表性内容，再考虑小众补充。"],
    localWarnings: ["城市线最怕看起来轻松，结果自己临时加太多不顺路的点。"]
  };

  const longStay = ["2天1晚", "3天2晚", "4天3晚"].includes(appState.days);
  const easyMode = ["亲子", "父母长辈"].includes(appState.peopleType) || appState.currentStatus.includes("老人孩子");
  const rainyMode = appState.currentStatus.includes("天气不好");
  const transitMode = appState.currentStatus.includes("中转") || appState.currentStatus.includes("行李");

  const dayTitle = transitMode
    ? `${appState.destination}｜车站 / 酒店周边轻松版`
    : longStay
      ? `${appState.destination}｜核心景区 + 本地正餐 + 晚间收尾`
      : `${appState.destination}｜代表性点位 + 顺路逛吃`;

  const dailyPlan = [
    createDayPlan({
      day: longStay ? "Day1" : "推荐",
      title: dayTitle,
      keyword: transitMode ? "今天最重要的是顺路和省力" : "不靠堆景点，也能玩明白",
      commute: transitMode ? "尽量控制在寄存点或酒店周边" : "市区内以步行 + 打车为主",
      intensity: easyMode ? "低" : "中低",
      budget: "单城市预算通常更可控，核心是住对区域、吃对一顿饭。",
      morning: transitMode
        ? "先处理行李或入住，再决定只保一个最顺路内容。"
        : `上午先去 ${playbook.routeNodes[1] || appState.destination} 方向的代表性内容，先把主线立住。`,
      lunch: "中午优先找一顿稳妥正餐，别空着肚子硬逛。",
      afternoon: rainyMode
        ? "下午优先室内或半室内内容，把长时间纯户外收掉。"
        : "下午根据体力决定要不要补第二个点，不建议为了完成度硬加。",
      evening: transitMode
        ? "晚上就在主商圈或酒店附近轻松吃饭收尾。"
        : "晚上留给顺路商圈、古城夜景或轻松散步，不再远折返。",
      stay: playbook.stayTips[0],
      food: `去哪里吃：${guessEatArea(appState.destination)}。吃什么：${guessDishList(appState.destination)}。怎么点：先一顿正餐，再补尝鲜。`,
      wear: easyMode ? "穿什么：舒服好走的鞋最重要，带长辈或孩子时别为了拍照牺牲脚感。" : "穿什么：舒服好走的鞋 + 一件可增减的外套。",
      booking: rainyMode ? "预约提醒：坏天气时优先看室内点位开放时间。" : "预约提醒：核心点位先看开放时间，别卡闭馆。",
      why: transitMode
        ? "为什么这样排：你现在最需要的不是景点数量，而是省力、顺路、不折腾。"
        : `为什么这样排：${appState.destination} 更适合把主线、吃饭片区、晚间动线排顺，而不是堆景点。`,
      coreStops: `景区内部重点：先抓 ${playbook.routeNodes[1] || appState.destination} 的核心内容，时间不够时先保主线。`,
      photoTip: "什么时候拍更好：早晚柔光更舒服，中午不值得专门为拍照折返。",
      skipTip: "哪些可以放弃：不顺路的小众点、重复感强的拍照店、第二商圈。",
      peopleNote: easyMode ? "这类人群最重要的是少走路、少折返、先吃热饭。" : "这类人群最重要的是先保主线，再补兴趣项。",
      reminder: transitMode ? "注意什么：古城石板路和远郊景点都不适合拖箱。" : "注意什么：单城市玩法也最怕自己临时加太多点。",
      badWeather: rainyMode ? "坏天气替代：把室外主线缩短，换成室内文化点和商圈。" : "坏天气替代：优先保室内内容和主商圈。",
      localTip: `${appState.destination} 真正舒服的玩法，是路线短、饭吃好、晚上不狼狈。`
    })
  ];

  if (longStay) {
    dailyPlan.push(
      createDayPlan({
        day: "Day2",
        title: `${appState.destination}｜第二核心点或轻松补充日`,
        keyword: easyMode ? "第二天一定更松一点" : "第二天才是补兴趣项的时候",
        commute: "按住处和主线顺路安排，不单独拉远点",
        intensity: easyMode ? "低" : "中低",
        budget: "今天不靠加点位提高价值，靠节奏提高舒服度。",
        morning: `上午补 ${playbook.routeNodes[2] || "第二核心点"}，但只保一个重点。`,
        lunch: "午饭还是优先顺路正餐，别特意绕去远店。",
        afternoon: easyMode ? "下午优先休息、喝茶、慢逛。" : "下午根据兴趣补一个拍照或人文方向，不再加远线。",
        evening: "晚上按返程或下一天节奏早点收。",
        stay: playbook.stayTips[0],
        food: `去哪里吃：继续围绕 ${guessEatArea(appState.destination)}。吃什么：挑昨天没吃到的代表性内容。`,
        wear: "穿什么：继续以舒服为主，别因为是第二天就硬顶。",
        booking: "预约提醒：今天也别把时间卡死。",
        why: "为什么这样排：第二天最值的不是景点数量，而是把昨天没看懂的补明白。",
        coreStops: "景区内部重点：只保一个核心补点，避免第二天反而更累。",
        photoTip: "什么时候拍更好：还是早晚最好。",
        skipTip: "哪些可以放弃：所有为了凑数的临时加项。",
        peopleNote: easyMode ? "第二天宁可留白，也别把第一天的疲劳叠上去。" : "第二天是补兴趣，不是补数量。",
        reminder: "注意什么：别把第二天排成“补漏清单”。",
        badWeather: "坏天气替代：把第二核心点换成室内文化点。",
        localTip: "当地人做城市线，第二天一般都会更松。"
      })
    );
  }

  return personalizeResult({
    status: "ok",
    destination: appState.destination,
    title: `${appState.destination}${appState.days}定制攻略`,
    profile: transitMode
      ? `你现在更需要一条 ${appState.destination} 的中转省力版路线。重点不是看多少，而是少走冤枉路、行李友好、吃饭稳妥。`
      : `这次建议围绕 ${playbook.routeNodes.join(" + ")} 来排。你真正需要的不是堆点位，而是把主线、吃饭片区、住哪里最省心这些事排明白。`,
    routeNodes: playbook.routeNodes,
    tags: [...playbook.tags, appState.days],
    fitReason: [
      `${appState.destination} 更适合在本地做集中体验，不建议和远点混排。`,
      `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合优先保内容质量。`,
      transitMode ? "因为你现在是中转 / 带行李状态，系统已经主动收缩路线。" : "系统已经按你的节奏和交通方式把路线往更落地方向收了。"
    ],
    dailyPlan,
    avoid: [`这次不建议从 ${appState.destination} 再强行拉去其他城市。`],
    traffic: playbook.traffic,
    stayTips: playbook.stayTips,
    mealAdvice: playbook.mealAdvice,
    weather: playbook.weather,
    clothing: playbook.clothing,
    spotGuides: playbook.spotGuides,
    localWarnings: playbook.localWarnings,
    budget: buildBudgetTips(),
    feasibility: buildFeasibility(playbook.routeNodes),
    adjustButtons: ["我不想走太远", "今天下雨了", "带父母太累了", "我想多吃一点"]
  });
}

function guessEatArea(destination) {
  const map = {
    "太原": "柳巷、钟楼街",
    "大同": "鼓楼、华严寺周边",
    "晋中": "南大街、衙门街",
    "忻州": "住处附近或主商圈",
    "临汾": "主商圈或景区回城顺路",
    "运城": "主商圈或景区顺路片区",
    "吕梁": "碛口古镇顺路馆子或离石主商圈",
    "朔州": "朔州主商圈、应县返城顺路馆子",
    "阳泉": "娘子关返城顺路馆子或主商圈"
  };
  return map[destination] || "主商圈";
}

function guessDishList(destination) {
  const map = {
    "太原": "刀削面、过油肉、羊杂割",
    "大同": "烧麦、刀削面、浑源凉粉",
    "晋中": "平遥牛肉、碗托、栲栳栳",
    "忻州": "热汤面、家常热菜",
    "临汾": "面食、热菜、地方小吃搭配",
    "运城": "晋南面食、热菜、本地小吃",
    "吕梁": "黄河沿线家常热菜、热汤面、碛口顺路小吃",
    "朔州": "热汤面、羊杂、家常热菜",
    "阳泉": "热汤面、家常热菜、顺路小馆"
  };
  return map[destination] || "本地面食和热菜";
}

function getCityPracticalPack(destination) {
  const map = {
    "太原": {
      restaurantExamples: [
        "想吃头脑、稍梅，优先去清和元老店一类的老字号，比较适合早饭或上午补一顿。",
        "想正经吃过油肉、山西菜，林香斋这类老字号比景区边随便找一家更稳。",
        "想带熟食和伴手礼，钟楼街或太原南站周边找六味斋、双合成最省心。"
      ],
      mealAdvice: [
        "太原更适合把一顿正餐给过油肉、刀削面，另一顿再留给钟楼街小吃。",
        "六味斋更像熟食和酱肉补给站，不建议把它当坐下来吃正餐的唯一安排。"
      ],
      spotGuides: [
        "晋祠别只在门口拍照，第一次来优先圣母殿、鱼沼飞梁、献殿这条主线。",
        "山西博物院不用每层都扫，第一次来优先青铜、北朝和晋商线。"
      ]
    },
    "大同": {
      restaurantExamples: [
        "古城里想吃老店，凤临阁可以优先排，适合烧麦和什锦铜火锅，看完华严寺后去最顺。",
        "想吃轻一点，古城周边找烧麦 + 热菜比只吃凉粉更稳；浑源凉粉更适合当配菜。"
      ],
      mealAdvice: [
        "大同最稳的是一顿烧麦或铜火锅正餐，再补一份凉粉，不要反过来。",
        "夜景回来再吃晚饭更顺，别下午先吃太散，晚上又没体力。"
      ],
      spotGuides: [
        "云冈石窟第一次来先抓昙曜五窟和大佛线，不要被“每个洞都想看”拖慢。",
        "华严寺重点看薄伽教藏殿和大雄宝殿，善化寺更适合第二梯队补充。"
      ]
    },
    "晋中": {
      restaurantExamples: [
        "平遥古城里想吃炒碗托，可以优先看董记炒碗托·裕成源店；这类更适合补一顿小吃。",
        "想买平遥牛肉，冠云这类老字号更稳；南大街的云锦成常被拿来顺路吃碗托。"
      ],
      mealAdvice: [
        "平遥最容易吃错的地方，是把牛肉和碗托都当正餐；更舒服的排法是热菜 + 主食打底，再补这些特色。",
        "古城里吃饭更适合放在南大街、衙门街顺路解决，不要为了某家店横穿古城。"
      ],
      spotGuides: [
        "平遥先上城墙，再看票号和县衙，别一进城先把时间花在拍照店和旅拍街上。",
        "双林寺值在彩塑，镇国寺更适合古建控，不建议第一次来把两座寺都硬塞一天。"
      ]
    },
    "忻州": {
      restaurantExamples: [
        "五台山里想坐下来吃一顿本地锅子，永红铁锅店这类老店相对更稳，适合看完寺庙后再去。",
        "忻州古城更适合找蒸肉、保德油糕、小笼蒸面这类小吃补一顿，不建议把小吃街当全天唯一正餐。"
      ],
      mealAdvice: [
        "五台山线更适合午饭吃热乎、晚饭早点收，别把吃饭拖到很晚。",
        "礼佛线不建议为了吃某家网红店专门绕远，体力和节奏比吃遍更重要。"
      ],
      spotGuides: [
        "五台山第一次来先保显通寺、塔院寺、五爷庙，不要一上来就追全寺庙打卡。",
        "雁门关重点在关城、地势和边塞感，不是只在入口和城门拍照。"
      ]
    },
    "临汾": {
      restaurantExamples: [
        "广胜寺出来想就近补一顿，像广胜寺镇的老蔡粗粮这类顺路馆子，比专门回城找店更省时间。",
        "回到临汾主商圈后，再补一顿晋南热菜，比一路只吃景区小吃更稳。"
      ],
      mealAdvice: [
        "临汾更适合一顿景区顺路热饭 + 一顿回城正餐，不适合全天零散吃。",
        "壶口线那天不要把午饭拖太晚，不然下午风景线体力会掉得很快。"
      ],
      spotGuides: [
        "广胜寺更顺的看法是先上寺看飞虹塔，再下到下寺和水神庙，不要上下反复折返。",
        "壶口瀑布如果去，就把它单独当成一天，不要和广胜寺、洪洞大槐树混排。"
      ]
    },
    "运城": {
      restaurantExamples: [
        "看完关帝庙想就近吃代表性，解州王剑羊肉泡或老字号解州羊肉泡这类店，比回城乱找更实用。",
        "运城市区更适合安排一顿完整晋南正餐，别把盐湖边的零食和小吃当正式晚饭。"
      ],
      mealAdvice: [
        "运城最稳的吃法是一顿羊肉泡、一顿晋南热菜，古建线和风景线各配一顿完整正餐。",
        "盐湖适合傍晚去，饭最好在前后顺路解决，不要晒完再临时找店。"
      ],
      spotGuides: [
        "关帝庙和永乐宫是两条不同气质的古建线，第一次来先保这两个核心点。",
        "盐湖更适合傍晚和侧光，不适合顶着中午最晒的时候硬冲。"
      ]
    },
    "长治": {
      restaurantExamples: [
        "想吃长治代表性小吃，可以优先看天仁聚驴肉香或潞乡甩饼这类本地店，适合做一顿轻正餐。",
        "如果当天还要去山水线，晚饭更适合回市区找稳妥晋菜，不要一路全靠甩饼硬顶。"
      ],
      mealAdvice: [
        "长治更适合先保一顿热乎正餐，再补驴肉甩饼，不建议两顿都吃成小吃。",
        "太行山水线那天别把午饭拖太晚，山路和景区线会比你想象中更耗体力。"
      ],
      spotGuides: [
        "上党门和长治博物馆适合放同一天，先把上党文化主线立住。",
        "八泉峡要单独成天，别把它和市区文化线混成一天。"
      ]
    },
    "晋城": {
      restaurantExamples: [
        "皇城相府周边想省事，陈府美食城这类景区顺路馆子比回县城再找更节省时间。",
        "晋城可以专门试高平烧豆腐，适合当热菜配主食，不适合只吃小吃拼盘。"
      ],
      mealAdvice: [
        "晋城古堡古建线更适合先保一顿热菜正餐，再补地方特色，不建议全天只吃零碎小吃。",
        "山地线那天要优先吃顺路热饭，别把吃饭拖到下山后才想起来。"
      ],
      spotGuides: [
        "皇城相府先抓河山楼和御书楼方向，再慢慢补宅院细节，会比乱逛更清楚。",
        "王莽岭更适合清早或上午，下午更适合留给回程，不要倒着排。"
      ]
    },
    "吕梁": {
      restaurantExamples: [
        "碛口更实用的吃法，是直接找古镇里顺路老客栈餐馆或主街馆子解决，不建议为了找店再开车折返。",
        "如果回离石住，晚饭更适合放在离石主商圈补一顿完整热菜。"
      ],
      mealAdvice: [
        "吕梁更适合一顿古镇顺路热饭 + 一顿回城正餐，不适合全天只靠零散小吃。",
        "黄河视角线那天别把午饭拖太晚，越晚出发越容易把观景和回程都压坏。"
      ],
      spotGuides: [
        "碛口古镇重点是码头、老街、黑龙庙和黄河边的整体节奏，不是钻遍所有巷子。",
        "黄河视角线只保一个最值方向，别把观景点排成一路打卡台。"
      ]
    },
    "朔州": {
      restaurantExamples: [
        "朔州想吃热乎一点，老三羊杂这类本地羊杂店更像当地人的吃法，适合木塔出来补一顿。",
        "边塞线回来后，优先找主商圈热汤面或羊杂馆，不要指望景区边解决得很舒服。"
      ],
      mealAdvice: [
        "朔州更适合一顿羊杂或热汤面 + 一顿家常热菜，不适合一路只啃零食。",
        "边塞线风大，热食优先级会比拍照和找网红店高很多。"
      ],
      spotGuides: [
        "应县木塔不是到门口拍完就走，第一次来至少要把木塔本体和周边视角看完整。",
        "广武长城更适合当第二主线补半天，不适合和更多边塞点连刷。"
      ]
    },
    "阳泉": {
      restaurantExamples: [
        "娘子关景区里如果想吃得稳一点，隐泉居的瀑布餐厅或娘子关宾馆餐厅这类顺路点比到处找更省事。",
        "返城后再补一顿主商圈热菜，会比在景区里一路吃零散小吃舒服很多。"
      ],
      mealAdvice: [
        "阳泉短线更适合一顿景区顺路简餐 + 一顿返城正餐，不要两顿都压在景区里。",
        "轻周边线最怕午饭拖太晚，下午再去第二个点时体力和耐心都会掉。"
      ],
      spotGuides: [
        "娘子关先抓关城、点将台和平阳湖一线，别一上来就把时间花在边边角角拍照点。",
        "藏山更适合第二主线补半天，不适合为了凑满把娘子关和更多点全塞同天。"
      ]
    }
  };
  return map[destination] || { restaurantExamples: [], mealAdvice: [], spotGuides: [] };
}

function buildBudgetTips() {
  const map = {
    "省钱": [
      "省钱版重点是住对区域、控制跨城，不是所有项目都压到最低。",
      "优先把钱花在顺路和热饭上，少花在临时折返、远距离打车和高溢价网红店上。",
      "短线比乱跨城更省。"
    ],
    "普通": [
      "普通预算最适合走成熟线，能把交通和体力成本都压住。",
      "钱花在住宿区域和一两顿正餐上，比盲目省更值。",
      "普通预算最怕看起来什么都能做，最后把钱花在碎转场上。"
    ],
    "舒适": [
      "舒适版优先把住处和转场做顺，体验会明显好很多。",
      "大同远线、五台山这类方向更值得把预算加在交通上。",
      "你花的钱应该更多买来省脚、省时、省心。"
    ],
    "轻奢": [
      "轻奢版的关键不是多看点，而是少折腾、住得稳、吃得准。",
      "包车或更好的住宿区域会明显提升舒适度。",
      "轻奢版更值得把预算放在夜景片区住处、关键转场和一顿真正舒服的晚饭上。"
    ]
  };
  return map[appState.budget] || map["普通"];
}

function buildFeasibility(routeNodes) {
  const destinationType = appState.destination === "山西全省" ? "省级路线" : "城市级路线";
  return [
    `路线类型：${destinationType}。`,
    `当前天数和目的地匹配度：${appState.destination === "山西全省" ? (["3天2晚", "4天3晚", "5天4晚", "6天5晚", "7天以上"].includes(appState.days) ? "合理" : "偏紧") : "合理"}。`,
    `当前交通方式：${appState.transport}。`,
    `当前路线核心节点：${routeNodes.join(" → ")}。`
  ];
}

function stripLeadLabel(value, labels = []) {
  if (!value) return "";
  let text = String(value).trim();
  labels.forEach((label) => {
    const safeLabel = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    text = text.replace(new RegExp(`^${safeLabel}[：:]\\s*`), "").trim();
  });
  return text;
}

function evaluatePlan() {
  if (!appState.destination) {
    return createRejectedResult(
      "请先选择目的地",
      "你点的是“玩一个城市”入口，这一步最重要的是先把城市选出来。先选目的地，后面的天数、人群和攻略才对得上。",
      ["先选择一个城市", "或者改成山西全省玩法"]
    );
  }

  if (appState.destination === "山西全省" && ["半天", "1天"].includes(appState.days)) {
    return createRejectedResult(
      "这次不建议按山西全省来排",
      "半天或1天更适合做单城市玩法。按全省来排，只会让你一直在转场，真正游玩的时间很少。",
      ["改成太原半日游", "改成大同1日游", "改成平遥1日游"]
    );
  }

  return appState.destination === "山西全省" ? buildProvinceResult() : buildCityResult();
}

function buildBudgetTips() {
  const map = {
    "省钱": [
      "把钱优先花在顺路交通和一顿热乎正餐上，比盲目多看一个点更值。",
      "住宿先保位置对，不一定最便宜，但一定别住到第二天还要大折返。"
    ],
    "普通": [
      "普通预算更建议每天保 1 顿舒服正餐，剩下再补小吃。",
      "住在主商圈、老城或第二天出发顺的地方，体验会比省几十块更好。"
    ],
    "舒适": [
      "舒适预算更适合把钱加在好一点的住宿位置、晚饭质量和省心交通上。",
      "这档预算不用追奢华，重点是少折腾、吃得稳、晚上收得舒服。"
    ],
    "轻奢": [
      "轻奢预算建议把钱花在核心片区住宿、少换乘和一顿真正像样的晚饭上。",
      "这档玩法最怕花钱花散，真正值的是住得近、走得顺、吃得有记忆点。"
    ]
  };
  return map[appState.budget] || map["普通"];
}

function buildFeasibility(routeNodes) {
  const provinceTrip = appState.destination === "山西全省";
  const enoughDays = provinceTrip
    ? ["3天2晚", "4天3晚", "5天4晚", "6天5晚", "7天以上"].includes(appState.days)
    : true;
  return [
    `路线类型：${provinceTrip ? "跨城市路线" : "单城市路线"}。`,
    `当前天数判断：${enoughDays ? "和这条线基本匹配" : "偏紧，建议主动减内容"}。`,
    `当前交通方式：${appState.transport}。`,
    `核心主线：${routeNodes.join(" → ")}。`
  ];
}

function getRequestedDayCount() {
  const map = {
    "半天": 1,
    "1天": 1,
    "2天1晚": 2,
    "3天2晚": 3,
    "4天3晚": 4,
    "5天4晚": 5,
    "6天5晚": 6,
    "7天以上": 7
  };
  return map[appState.days] || 1;
}

function getCityContext() {
  return {
    longStay: getRequestedDayCount() >= 2,
    easyMode: ["亲子", "父母长辈"].includes(appState.peopleType) || appState.currentStatus.includes("老人孩子"),
    rainyMode: appState.currentStatus.includes("天气不好"),
    transitMode: appState.currentStatus.includes("中转") || appState.currentStatus.includes("行李"),
    driveFriendly: ["自驾", "包车"].includes(appState.transport),
    wantsPhoto: appState.interests.includes("拍照打卡"),
    wantsAncient: appState.interests.includes("古建寺庙") || appState.interests.includes("黑神话同款古建"),
    wantsFood: appState.interests.includes("面食美食"),
    wantsMountain: appState.interests.includes("太行山水") || appState.interests.includes("黄河风光"),
    wantsFaith: appState.interests.includes("五台山礼佛")
  };
}

function buildTailDay(cityName, day, extraSpot, extraArea, note) {
  return createDayPlan({
    day,
    title: `${cityName}｜补一个顺路内容后收尾`,
    keyword: "最后一天只做顺路补充，不重新开新主线",
    commute: "围绕住处、返程点和顺路区域安排",
    intensity: "低",
    budget: "今天的钱优先花在顺路热饭和返程省心上，不适合重开高成本新线。",
    morning: `上午只补一个最顺路、你前两天没看够的内容，比如 ${extraSpot}。`,
    lunch: `午饭就在 ${extraArea} 顺路解决，别为了吃特意绕远。`,
    afternoon: "按返程时间收口，不外接新远线。",
    evening: "返程。",
    stay: "通常不再换酒店。",
    food: `去哪里吃：${extraArea}。吃什么：稳妥热饭即可。怎么点：今天以顺路、热乎为主。`,
    wear: "舒服为主，今天不是硬走日。",
    booking: "重点不是预约，而是返程时间和退房时间别卡乱。",
    why: `最后一天最怕觉得还有半天就再开新线，反而把整趟节奏拖散。${note ? ` ${note}` : ""}`,
    coreStops: "今天没有新主线，只做收尾补充。",
    photoTip: "今天不是专门拍照日，顺手留几张就够。",
    skipTip: "可以放弃：所有需要重新出城或重新拉长转场的加项。",
    peopleNote: "最后一天的价值在收口，不在重开。",
    reminder: "别让返程变成整趟最赶的一段。",
    badWeather: "天气不好就直接压缩补点。",
    localTip: "会排多天线的人，最后一天通常都很克制。"
  });
}

function appendExtendedDays(dailyPlan, cityName, extraSpot, extraArea, note) {
  if (appState.days === "3天2晚") {
    dailyPlan.push(buildTailDay(cityName, "Day3", extraSpot, extraArea, note));
  }
  if (appState.days === "4天3晚") {
    dailyPlan.push(
      createDayPlan({
        day: "Day3",
        title: `${cityName}｜慢补一个兴趣点`,
        keyword: "第三天不是重开，而是补你最在意的一块",
        commute: "围绕住处或顺路区域补一个兴趣点",
        intensity: "低",
        budget: "第三天的钱应该花在轻松补足，而不是高成本折返。",
        morning: `上午只保 ${extraSpot} 或一个同类型顺路内容，不额外再开第二条线。`,
        lunch: `午饭继续在 ${extraArea} 一带顺路解决。`,
        afternoon: "下午回酒店休息、补拍照或轻松逛街，不再加重内容。",
        evening: "晚上留给你最想再体验一次的区域，比如夜景、老街或一顿晚饭。",
        stay: "继续住原区域，不换酒店。",
        food: `去哪里吃：${extraArea}。吃什么：把前两天没吃到的代表性内容补齐。怎么点：今天适合吃舒服一点。`,
        wear: "继续穿舒服鞋，今天主打轻松。",
        booking: "第三天重点看营业时间，不追预约难点。",
        why: "第三天真正值的是补兴趣，不是为了完成度乱加。",
        coreStops: "只保一个你最在意的顺路内容。",
        photoTip: "第三天适合补前两天没拍够的内容。",
        skipTip: "可以放弃：所有需要重开远线的点。",
        peopleNote: "第三天越克制，整趟越舒服。",
        reminder: "别因为“还有一天”就突然把节奏拉满。",
        badWeather: "天气不好就把第三天压回室内或主商圈。",
        localTip: "多住一天最值的不是多去三个点，而是把最喜欢的一段玩圆。"
      }),
      buildTailDay(cityName, "Day4", extraSpot, extraArea, note)
    );
  }
}

function buildProvinceSupplementDay(result, dayIndex, target) {
  const ctx = getCityContext();
  const isLast = dayIndex === target;
  const classicLine = (result.routeNodes || []).includes("大同");
  const faithLine = (result.routeNodes || []).includes("五台山");
  const riverLine = (result.routeNodes || []).includes("壶口瀑布") || (result.routeNodes || []).includes("运城");

  if (isLast) {
    const tailCity = riverLine ? "运城" : classicLine ? "大同" : faithLine ? "忻州" : "太原";
    const tailSpot = riverLine
      ? "盐湖日落或关帝庙补看"
      : faithLine
        ? "台怀镇顺路寺院或忻州古城"
        : classicLine
          ? "善化寺、大同博物馆或古城晨逛"
          : "平遥古城晨逛或太原顺路补点";
    const tailArea = riverLine ? "运城主商圈、盐湖方向" : faithLine ? "台怀镇、忻州古城" : classicLine ? "大同古城、鼓楼周边" : "太原主商圈、平遥古城边";
    return buildTailDay(tailCity, `Day${dayIndex}`, tailSpot, tailArea, "省级多天线最后一天一定先保返程和顺路收口，不再重开新主线。");
  }

  if (riverLine) {
    return createDayPlan({
      day: `Day${dayIndex}`,
      title: "运城 / 临汾｜晋南主线深看日",
      keyword: "多出来的一天应该拿来把晋南主线看扎实，不是东一脚西一脚补点",
      commute: ctx.driveFriendly ? "自驾 / 包车顺着晋南主线走最稳" : "今天更要主动压缩折返，围绕一条主线深看",
      intensity: ctx.easyMode ? "低" : "中",
      budget: "这一天的钱更该花在顺路交通和一顿舒服正餐上，而不是额外开很多远线。",
      morning: "上午只保一个真正值的晋南主点，比如永乐宫、解州关帝庙或壶口补看，不做三连跳。",
      lunch: "午饭在主线顺路馆子吃热饭，晋南线不要拖成一路零散小吃。",
      afternoon: ctx.wantsFood ? "下午把盐湖、老城或一顿代表性晋南正餐补完整。" : "下午顺路补一个轻内容，比如盐湖、老城或黄河视角，不再开新大线。",
      evening: "晚上回主商圈收口，给第二天返程留弹性。",
      stay: "继续住主商圈或第二天出发顺的区域，不换酒店最省心。",
      food: "去哪里吃：主商圈、老城顺路馆子。吃什么：晋南热菜、面食、地方凉菜搭配。怎么点：一顿像样正餐 + 一样特色就够。",
      wear: "舒服鞋 + 外套最实用，黄河线和盐湖线都别只顾拍照穿搭。",
      booking: "今天重点不是抢更多点位，而是反推车程和闭馆时间。",
      why: "晋南线真正难的不是内容不够，而是很容易低估车程和景点分散度，所以多出来的一天要拿来减折返。",
      coreStops: "只保一个真正值的主点深看，再补一个顺路轻内容。",
      photoTip: "黄河、盐湖和老城都更适合早晚光线，不用把拍照时间全挤到中午。",
      skipTip: "可以果断放弃：同一天壶口、永乐宫、关帝庙、盐湖全塞满。",
      peopleNote: ctx.easyMode ? "带长辈或孩子时，今天更要把车程和午饭放在前面。" : "这一天的价值是把晋南主线看透，而不是补齐清单。",
      reminder: "晋南最怕多出来一天就觉得什么都能顺便去。",
      badWeather: "坏天气时主动把重点压回永乐宫、关帝庙、老城或主商圈，不硬追黄河线长时间户外。",
      localTip: "真正懂晋南的人，会拿多出来的一天做主线深看，而不是四处打卡。"
    });
  }

  if (faithLine) {
    return createDayPlan({
      day: `Day${dayIndex}`,
      title: "五台山｜主寺深看 + 台怀镇慢收日",
      keyword: "礼佛线多出来的一天要用来走慢，不是加数量",
      commute: "围绕台怀镇主寺一线顺路安排，不重开山里远线",
      intensity: ctx.easyMode ? "低" : "中低",
      budget: "这一天的钱花在住得近、吃得热、少折腾上更值。",
      morning: "上午只保一个你最想认真看的主寺或礼佛段，不扫庙。",
      lunch: "中午在台怀镇顺路吃热饭，礼佛线不要空着肚子走山路。",
      afternoon: "下午留给慢补、休息或在台怀镇主线收尾，不额外开边塞线。",
      evening: "晚上早点回酒店，礼佛线不适合拖成很晚的夜路。",
      stay: "继续住台怀镇或第二天出发顺的区域，不换酒店最稳。",
      food: "去哪里吃：台怀镇顺路馆子。吃什么：热汤面、家常热菜。怎么点：热乎、稳妥、别太晚。",
      wear: "防风外套、长裤、防滑鞋都要带，山里体感永远比市区低。",
      booking: "寺院和景区开放时间要反推，礼佛线更怕晚出发。",
      why: "五台山真正值的不是寺庙数量，而是节奏、体感和礼佛氛围，所以多出来的一天要拿来走慢。",
      coreStops: "今天只保一条主寺主线深看，不再乱跳小庙。",
      photoTip: "晨间和傍晚更适合拍山里氛围，白天中段别为拍照折返很多次。",
      skipTip: "可以果断放弃：多出来一天就临时补雁门关或再开一条远线。",
      peopleNote: ctx.easyMode ? "长辈线和亲子线更要把保暖、热饭和休息放前面。" : "礼佛慢线越克制，体验越完整。",
      reminder: "五台山最怕把“住一晚”排成“多刷几个点”。",
      badWeather: "坏天气直接压回台怀镇主线，不做长距离山路转场。",
      localTip: "懂五台山的人，会把多出来的一天拿来慢，不会拿来冲数量。"
    });
  }

  return createDayPlan({
    day: `Day${dayIndex}`,
    title: classicLine ? "大同｜古城深看 + 机动补强日" : "太原 / 平遥｜顺路深看日",
    keyword: "多出来的一天应该拿来把经典线看透，不是临时开新地图",
    commute: classicLine ? "继续住古城边，步行 + 短打车最顺" : "围绕古城、主商圈和高铁动线安排",
    intensity: ctx.easyMode ? "低" : "中低",
    budget: "今天的钱优先花在住得顺、吃得好和少折腾上，不用再为远线额外加预算。",
    morning: classicLine ? "上午补善化寺、大同博物馆或古城里昨天没看透的一段，只保一个主角。" : "上午把平遥古城晨光或太原顺路人文点补完整，不再追远线。",
    lunch: classicLine ? "午饭继续在古城边吃一顿稳妥热饭。" : "午饭围绕主商圈或古城边顺路解决，先保热饭。",
    afternoon: ctx.wantsPhoto ? "下午留给拍照和慢逛，不再为了数量加点。" : "下午补一个顺路轻内容，比如老城慢逛、博物馆或茶馆休整。",
    evening: "晚上把最喜欢的一段再体验一次，早点收，不重开新线。",
    stay: classicLine ? "继续住古城边，不换酒店最省心。" : "住原区域最稳，不为了最后一点内容再换住处。",
    food: classicLine ? "去哪里吃：古城鼓楼、华严寺周边。吃什么：烧麦、刀削面、铜火锅。怎么点：保一顿像样正餐。" : "去哪里吃：主商圈、古城边。吃什么：热菜主食 + 一样地方特色。怎么点：舒服、顺路、不过量。",
    wear: "继续穿舒服鞋，秋冬和大风天补一件外套。",
    booking: "今天重点是把顺路内容补圆，不追新的预约型难点。",
    why: "经典省线多出来的一天，最值的是把已经在路上的城市看深一点，而不是突然切去另一条完全不同的线。",
    coreStops: classicLine ? "今天只保一个最想深看的大同主点。" : "今天只保一个最想补圆的顺路内容。",
    photoTip: "拍照放在早晚顺手留，不为出片重新绕路。",
    skipTip: "可以果断放弃：五台山、壶口瀑布、晋东南这类完全不同方向的临时加塞。",
    peopleNote: ctx.easyMode ? "多出来的一天拿来降强度，往往比多去一个点更值。" : "真正会玩经典线的人，多出来的一天会拿来做深看和缓冲。",
    reminder: "经典线最怕的是“反正还有一天”，结果临时改成跨区域赶场。",
    badWeather: "坏天气时把重点压回博物馆、寺庙、古城主线和热饭，不追长时间户外。",
    localTip: "像本地熟人会给你排的，多出来的一天一定是拿来减折返、补最值，不是强行凑满。"
  });
}

function buildCitySupplementDay(result, dayIndex, target) {
  const ctx = getCityContext();
  const destination = result.destination || appState.destination;
  const routeNodes = result.routeNodes || [destination];
  const focus = routeNodes[1] || destination;
  const second = routeNodes[2] || "主商圈";
  const eatArea = guessEatArea(destination);
  const isLast = dayIndex === target;

  if (isLast) {
    return buildTailDay(destination, `Day${dayIndex}`, `${focus} 或 ${second}`, `${eatArea}、主商圈`, `${destination} 最后一天继续以顺路、热饭和返程为先。`);
  }

  return createDayPlan({
    day: `Day${dayIndex}`,
    title: `${destination}｜${ctx.wantsAncient ? "古建深看日" : ctx.wantsPhoto ? "拍照慢补日" : ctx.wantsFood ? "逛吃收口日" : "顺路深看日"}`,
    keyword: "多出来的一天要拿来把主线补圆，不是再开一条完全不同的线",
    commute: ctx.transitMode ? "围绕酒店、寄存点和主商圈安排，不重开远线" : "围绕住处和主线顺路安排，少折返",
    intensity: ctx.easyMode ? "低" : "中低",
    budget: "今天的钱应该花在顺路交通、一顿舒服正餐和少折腾上，不靠多加点位堆价值。",
    morning: ctx.wantsAncient
      ? `上午只保 ${focus} 或同类型古建主点深看，不再把很多重复内容挤在一起。`
      : ctx.wantsPhoto
        ? `上午把 ${focus} 或 ${second} 的好光线时段补完整，避免中午硬拍。`
        : `上午只补 ${focus} 或 ${second} 其中一个顺路内容，不再重开新主线。`,
    lunch: `午饭继续在 ${eatArea} 顺路解决，先保热饭和坐得下来。`,
    afternoon: ctx.wantsFood
      ? "下午留给主商圈、老城或地方馆子慢慢吃、慢慢走，不追第二条大线。"
      : "下午补一个轻内容或留给休息、拍照、逛街，不再为了完成度硬加。",
    evening: ctx.easyMode
      ? "晚上在住处附近舒服收尾，不排复杂夜游。"
      : "晚上把最有氛围的一段再体验一次，比如夜景、老街或一顿晚饭，然后早点收。",
    stay: "继续住原区域最省心，不换酒店。",
    food: `去哪里吃：${eatArea}。吃什么：${guessDishList(destination)}。怎么点：今天适合一顿热饭 + 一样地方特色，不要满桌乱点。`,
    wear: "继续穿舒服鞋；有风或早晚温差时加一件外套。",
    booking: "今天重点看顺路内容的开闭馆，不追新的预约难点。",
    why: `${destination} 多出来的一天，真正值的是把主线补圆、把节奏放松，而不是再开一条新远线。`,
    coreStops: `今天只保一个真正想深看的主角，比如 ${focus} 或 ${second}。`,
    photoTip: ctx.wantsPhoto ? "早晚拍，白天中段少折返，出片会比硬跑两个点更稳。" : "拍照顺手留就够，不需要为了照片重绕一圈。",
    skipTip: `可以果断放弃：所有需要重新出城、重新拉长转场，或者和 ${focus} 主线价值重复的临时加项。`,
    peopleNote: ctx.easyMode ? "多出来的一天更该拿来减强度、吃热饭、少折返。" : "真正舒服的城市多天线，都是把主线越玩越顺，不是越玩越散。",
    reminder: ctx.transitMode ? "带行李或中转时，多出来的一天也不要把自己排得像赶场。" : "最容易坏掉的一步，是觉得还有时间，就不停往里塞新内容。",
    badWeather: "坏天气时主动压回室内、主商圈和顺路内容，不硬撑长时间纯户外。",
    localTip: `像当地熟人会给你排的，多出来的一天一定是拿来做深看、补饭口和减折返，不会再开新地图。`
  });
}

function ensureRequestedDailyPlan(result) {
  if (!result || result.status !== "ok") return result;

  const targetCount = getRequestedDayCount();
  const currentPlan = Array.isArray(result.dailyPlan) ? result.dailyPlan.filter(Boolean).map((item) => ({ ...item })) : [];
  let dailyPlan = [...currentPlan];

  if (targetCount <= 1) {
    if (!dailyPlan.length) {
      dailyPlan = [buildCitySupplementDay(result, 1, 1)];
    } else {
      dailyPlan = [dailyPlan[0]];
    }
    dailyPlan[0].day = "推荐";
    return { ...result, dailyPlan };
  }

  while (dailyPlan.length < targetCount) {
    const dayIndex = dailyPlan.length + 1;
    const extraDay = appState.destination === "山西全省"
      ? buildProvinceSupplementDay(result, dayIndex, targetCount)
      : buildCitySupplementDay(result, dayIndex, targetCount);
    dailyPlan.push(extraDay);
  }

  if (dailyPlan.length > targetCount) {
    dailyPlan = dailyPlan.slice(0, targetCount);
  }

  dailyPlan = dailyPlan.map((item, index) => ({
    ...item,
    day: `Day${index + 1}`
  }));

  return { ...result, dailyPlan };
}

function finalizeConcreteCityResult(result) {
  return personalizeResult({
    ...result,
    budget: buildBudgetTips(),
    feasibility: buildFeasibility(result.routeNodes || []),
    adjustButtons: result.adjustButtons || ["我不想走太远", "今天下雨了", "我想多吃一点", "只保轻松版"]
  });
}

function buildConcreteCityResult(destination) {
  const ctx = getCityContext();
  const {
    longStay,
    easyMode,
    rainyMode,
    transitMode,
    driveFriendly,
    wantsPhoto,
    wantsAncient,
    wantsFood,
    wantsMountain,
    wantsFaith
  } = ctx;

  const builders = {
    "太原": () => {
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: transitMode ? "太原｜晋祠半日 + 钟楼街晚饭" : "太原｜晋祠 + 钟楼街 / 柳巷收尾",
          keyword: "第一次来太原，先把山西入口看明白",
          commute: "市区打车最省心，不建议同天再跨平遥。",
          intensity: easyMode ? "低" : "中低",
          budget: "太原短线的钱先花在住对片区和第一顿热饭上。",
          morning: "上午先去晋祠，重点看圣母殿、鱼沼飞梁、古树和古建格局，别只在门口拍完就走。",
          lunch: "午饭回市区或晋祠回城顺路解决，先吃刀削面 + 过油肉，别一上来全吃成小吃。",
          afternoon: rainyMode ? "下午转山西博物院或回主商圈休整，雨天别硬走户外长线。" : transitMode ? "下午直接回酒店放行李，再去钟楼街附近慢慢逛。" : "下午按状态补山西博物院，或者直接回酒店休息，别为了完成度再拉远。",
          evening: wantsFood ? "晚上把钟楼街、柳巷留给吃饭和散步，刀削面、头脑、羊杂割按顺路补。" : "晚上去钟楼街或柳巷收尾，走一小段夜景就够，不需要再换第二商圈。",
          stay: "住柳巷、钟楼街、迎泽区最顺；第二天很早走的话，高铁党可住太原南站附近。",
          food: "去哪里吃：柳巷、钟楼街、迎泽主商圈。吃什么：刀削面、过油肉、羊杂割、头脑。怎么点：先一顿正餐，再补一两样小吃。",
          wear: "舒服鞋 + 一件可增减的外套最实用。",
          booking: "如果要补山西博物院，先看预约和开放时间。",
          why: "太原最值的不是点位数量，而是先把晋祠和老城一线排顺。",
          coreStops: "晋祠优先看核心古建，别把时间先花在外围随便逛。",
          photoTip: "晋祠下午光线更柔，钟楼街更适合傍晚到夜景。",
          skipTip: "可以果断放弃：同天再跨平遥，或临时加太原远郊点。",
          peopleNote: easyMode ? "太原省力版最重要的是少折返、先吃热饭。" : "太原真正有意思的是看明白晋文化入口，而不是到处打卡。",
          reminder: "晋祠比很多人想象中更费脚，别穿纯拍照鞋。",
          badWeather: "坏天气时就把重点压在山西博物院 + 老城逛吃。",
          localTip: "第一次来太原，先走晋祠 + 老城，比满城拼点更像会玩。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: "晋祠 + 钟楼街｜先把太原主线立住",
            keyword: "先抓晋文化入口，再把第一顿山西味吃明白",
            commute: "市区打车最顺，别把时间浪费在折返上。",
            intensity: easyMode ? "低" : "中低",
            budget: "今天的钱用在晋祠、晚饭和住对地方上最值。",
            morning: "上午去晋祠，核心看圣母殿、鱼沼飞梁、古树名泉，别被外围景观分神。",
            lunch: "午饭回城吃刀削面、过油肉，第一次来别把正餐让给零散小吃。",
            afternoon: "下午回酒店调整，或者顺手补一个轻量老城点，不再拉远。",
            evening: wantsFood ? "晚上留给钟楼街、柳巷，主食 + 小吃混搭着吃，慢慢建立山西第一口记忆。" : "晚上去钟楼街 / 柳巷收尾，走一小段夜景就够。",
            stay: "柳巷、钟楼街、迎泽区最省心。",
            food: "去哪里吃：钟楼街、柳巷。吃什么：刀削面、过油肉、羊杂割。怎么点：先热菜主食，再补小吃。",
            wear: "舒服鞋 + 薄外套。",
            booking: "第二天如果去博物院，今晚先看预约。",
            why: "太原第一天最值的是把晋祠和晚饭排顺，不是满城乱跑。",
            coreStops: "晋祠先抓核心建筑，别把时间先耗在外围拍照。",
            photoTip: "钟楼街夜景比白天更有氛围。",
            skipTip: "可以果断放弃：第一天硬跨平遥或加远郊。",
            peopleNote: "第一天重点是立住主线，不追数量。",
            reminder: "太原看起来点不远，但实际最容易浪费在折返上。",
            badWeather: "雨天就压缩晋祠时长，补老城室内内容。",
            localTip: "会排太原的人，第一天一定先保晋祠。"
          }),
          createDayPlan({
            day: "Day2",
            title: wantsFood ? "山西博物院 + 长风商圈好好吃一顿" : "山西博物院 + 汾河 / 晋阳湖轻松收尾",
            keyword: wantsFood ? "第二天用博物院 + 吃饭把太原玩完整" : "第二天补室内主线，再留一点松弛感",
            commute: "围绕博物院和主商圈顺路安排，不外接平遥。",
            intensity: "低",
            budget: "今天不用靠加点位提高价值，靠内容完整度取胜。",
            morning: "上午去山西博物院，把前一天看过的晋祠和山西整体历史脉络对起来。",
            lunch: wantsFood ? "中午专门排一顿更像样的晋菜，不急着赶下一点。" : "午饭顺路解决，先保热饭。",
            afternoon: easyMode ? "下午去汾河或晋阳湖边走一段，给长辈、孩子留休息空间。" : "下午去汾河或晋阳湖散步收尾，不再拉第二主线。",
            evening: wantsFood ? "晚上再补一顿你昨天没吃到的代表性内容，舒服收尾。" : "晚上按返程或休息节奏收口，不折返。",
            stay: "继续住原区域最省心。",
            food: wantsFood ? "去哪里吃：长风商务区或老城主商圈。吃什么：晋菜热菜、面食。怎么点：今天适合一顿完整正餐。" : "去哪里吃：主商圈顺路馆子。吃什么：热汤面、家常热菜。",
            wear: "继续以舒服鞋为主。",
            booking: "博物院开放时间和预约信息提前看。",
            why: "第二天补山西博物院，比临时拉平遥或远点更完整。",
            coreStops: "博物院不用展厅全扫，重点抓山西历史主线。",
            photoTip: "汾河和晋阳湖更适合傍晚顺手拍。",
            skipTip: "可以果断放弃：第二天硬跨平遥。",
            peopleNote: "太原两天版的价值在完整和轻松，不在点位堆满。",
            reminder: "第二天最怕觉得还有空，就再临时加远点。",
            badWeather: "雨天就把重点放在博物院 + 商圈。",
            localTip: "太原 2 天做得舒服的人，第二天通常都很克制。"
          })
        );
        appendExtendedDays(dailyPlan, "太原", "晋阳湖或钟楼街补逛", "钟楼街、长风商务区", "太原不适合最后一天再突然开跨城线。");
      }

      return finalizeConcreteCityResult({
        status: "ok",
        destination,
        title: `太原${appState.days}入门稳妥线`,
        profile: transitMode ? "你这次更适合一条太原省力版路线。重点不是看多，而是晋祠主线顺、晚饭稳、中转也不狼狈。" : "太原最适合当山西入口城市来排，把晋祠、山西博物院和老城晚饭顺起来，会比乱跨城更完整。",
        routeNodes: ["太原", "晋祠", "山西博物院"],
        tags: ["晋文化入口", "老城逛吃", appState.days],
        fitReason: ["太原更适合做山西入门线，不建议短天数里再硬跨平遥。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合把晋祠和市区主线看透。`],
        dailyPlan,
        avoid: ["这次不建议同天再跨平遥。", "这次不建议把晋祠、博物院和太原周边远点全塞满。"],
        traffic: ["市区内打车最省心。", "半天和 1 天版都不建议再跨去平遥。"],
        stayTips: ["住柳巷、钟楼街或迎泽区最省心。", "第二天很早走的话，高铁党可住太原南站附近。"],
        mealAdvice: ["第一顿优先刀削面、过油肉、羊杂割。", "钟楼街适合晚上慢慢补小吃，不建议一上来就全吃散。"],
        weather: ["春秋早晚温差明显，晚上加一件外套更稳。", "夏天中午别在户外硬走太久。"],
        clothing: ["舒服好走的鞋最重要。", "带个充电宝和水杯更从容。"],
        spotGuides: ["晋祠是太原最重要的人文入口。", "山西博物院适合放在第二天补全山西主线。"],
        localWarnings: ["太原最怕行程排散。", "只有半天时，宁可只保一个核心点。"],
        adjustButtons: ["我不想走太远", "今天下雨了", "我想多吃一点", "只保半天版"]
      });
    },
    "大同": () => {
      const deepMode = wantsAncient || wantsPhoto;
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: transitMode ? "大同古城 + 华严寺轻量版" : "云冈石窟 + 大同古城夜景",
          keyword: "大同一天只保一条主线最舒服",
          commute: transitMode ? "围绕古城和住处短接最稳" : "上午云冈，下午回古城最顺",
          intensity: easyMode ? "低" : "中",
          budget: "大同短线的钱最该花在顺路交通和一顿稳妥正餐上。",
          morning: transitMode ? "上午先保华严寺和古城一线，不拉远。" : "上午先去云冈石窟，重点看核心窟和最有代表性的造像变化，不追全走完。",
          lunch: "中午回城吃烧麦、刀削面或一顿稳妥热菜，别拖太晚。",
          afternoon: transitMode ? "下午继续古城轻松走一段。" : deepMode ? "下午补华严寺，古建和辽金建筑感更完整。" : "下午回古城，轻量看华严寺或善化寺二选一。",
          evening: "晚上留给大同古城夜景和晚饭，不再拉第二商圈。",
          stay: "住古城边最顺。",
          food: "去哪里吃：鼓楼、华严寺周边。吃什么：烧麦、刀削面、浑源凉粉。怎么点：先正餐，再补凉粉。",
          wear: "防风外套和舒服鞋都很重要。",
          booking: "云冈尽量放上午，寺庙注意闭馆时间。",
          why: "大同真正值的是云冈 + 古城，不是一天里把远线和市区全塞进去。",
          coreStops: "云冈先看核心窟和大佛，华严寺先抓主殿和辽金气质。",
          photoTip: "云冈上午更稳，古城傍晚到夜景更出片。",
          skipTip: "可以果断放弃：同天再硬加悬空寺或应县木塔。",
          peopleNote: "大同一天版关键是别贪远线。",
          reminder: "云冈很大，别把每个窟都当成必须看完。",
          badWeather: "雨天时把重点压回华严寺 + 古城。",
          localTip: "第一次来大同，一天只保云冈和古城是最稳的。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: "云冈石窟 + 华严寺 / 大同古城夜景",
            keyword: "大同第一天就该把石窟和古城抓住",
            commute: "上午去云冈，下午回古城最顺",
            intensity: easyMode ? "中低" : "中高",
            budget: "今天的钱主要花在景区交通和门票上。",
            morning: "上午先去云冈石窟，先抓核心窟和最有代表性的造像差异。",
            lunch: "中午回城吃烧麦、刀削面或一顿稳妥热菜，别拖太晚。",
            afternoon: deepMode ? "下午重点补华严寺，古建爱好者状态好再补善化寺。" : "下午补华严寺或善化寺二选一，不为完成度全都塞。",
            evening: "晚上留给大同古城夜景和一顿像样晚饭，早点收。",
            stay: "住古城边最省心。",
            food: "去哪里吃：鼓楼、华严寺周边。吃什么：烧麦、刀削面、浑源凉粉、铜火锅。怎么点：先保一顿完整正餐。",
            wear: "防风外套 + 好走的鞋，夜景比太原更冷。",
            booking: "云冈放上午最值，寺庙注意闭馆时间。",
            why: "云冈上午看、古城下午接，是大同最顺的一条主线。",
            coreStops: "云冈先抓核心窟和大佛，华严寺再看辽金古建气质。",
            photoTip: "古城蓝调时刻最出片，云冈上午更稳。",
            skipTip: "可以果断放弃：第一天临时加悬空寺、应县木塔。",
            peopleNote: "大同第一天最怕内容过满，结果每个点都只看个皮毛。",
            reminder: "云冈不是顺手点，它本身就值半天到大半天。",
            badWeather: "雨天就把重点压回古城寺庙线。",
            localTip: "大同 2 天最像本地人会排的，就是第一天稳稳抓住云冈和古城。"
          }),
          createDayPlan({
            day: "Day2",
            title: driveFriendly ? "悬空寺 / 应县木塔 二选一 + 回城收尾" : "大同古城深看 + 博物馆轻补",
            keyword: driveFriendly ? "第二天远线只保一个才不赶" : "非自驾版把市区线看扎实更舒服",
            commute: driveFriendly ? "自驾或包车更稳" : "古城内步行 + 打车轻量串联",
            intensity: easyMode ? "低" : "中",
            budget: driveFriendly ? "今天的钱花在顺路交通比花在多加点位更值。" : "非自驾版今天别为了“补齐”额外花远线成本。",
            morning: driveFriendly ? "上午悬空寺和应县木塔二选一，选一个看明白比两边都沾一点强。" : "上午在古城继续深看华严寺、善化寺或大同博物馆。",
            lunch: "午饭回城或顺路馆子吃热饭，不空着肚子赶路。",
            afternoon: driveFriendly ? "下午看完就回程，不再加别的远点。" : "下午继续古城慢走或去大同博物馆，不拉外线。",
            evening: "晚上收状态，不再硬排第二段夜游。",
            stay: "如果还住一晚，继续住古城边最顺。",
            food: "去哪里吃：古城边、回城顺路馆子。吃什么：铜火锅、刀削面、家常热菜。怎么点：今天重点是热乎和稳。",
            wear: "远线版注意防风；市区版继续穿舒服鞋。",
            booking: "远线版要反推返程时间，别两边都想兼顾。",
            why: driveFriendly ? "大同第二天最怕既想悬空寺又想应县木塔，最后全程都在赶路。" : "非自驾版真正舒服的排法，是把市区线看扎实，不硬塞远点。",
            coreStops: driveFriendly ? "远线今天只保一个主角。" : "市区线今天只抓一个最想深看的点。",
            photoTip: "远线更适合上午；古城和寺庙顺手拍就够。",
            skipTip: "可以果断放弃：第二天临时再加第三条远线。",
            peopleNote: "大同第二天越克制，体验越完整。",
            reminder: "最容易坏掉的一步，是第二天临时加内容。",
            badWeather: "坏天气就直接取消远线，留在市区收尾。",
            localTip: "懂大同的人，第二天远线一定只保一个。"
          })
        );
        appendExtendedDays(dailyPlan, "大同", "善化寺或大同博物馆", "古城周边", "大同不适合最后一天再重开远线。");
      }
      return finalizeConcreteCityResult({
        status: "ok",
        destination,
        title: `大同${appState.days}石窟古城线`,
        profile: "大同最值的是把云冈石窟、大同古城和辽金古建顺起来，不建议短天数里再乱拉远线。",
        routeNodes: ["大同", "云冈石窟", "大同古城"],
        tags: ["石窟", "古城", appState.days],
        fitReason: ["大同更适合做石窟 + 古城主线。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，适合先抓云冈和古城，再决定远线。`],
        dailyPlan,
        avoid: ["这次不建议同天双塞悬空寺和应县木塔。", "非自驾版不建议硬排八九十公里外远线。"],
        traffic: ["云冈石窟适合上午去。", "悬空寺、应县木塔更适合自驾或包车二选一。"],
        stayTips: ["建议住古城边，晚饭、夜景和第二天出发都方便。", "第一晚尽量别住太偏。"],
        mealAdvice: ["大同正餐可以抓烧麦、刀削面、铜火锅。", "浑源凉粉更适合搭配吃，不建议单独顶正餐。"],
        weather: ["春秋夜景风感强。", "冬天体感明显更冷，别轻装。"],
        clothing: ["防风外套和好走的鞋都很重要。", "夏天晚上也建议带一件外套。"],
        spotGuides: ["云冈重点是造像风格变化，不是只拍大佛。", "华严寺比很多人想象中更值得古建爱好者留时间。"],
        localWarnings: ["大同最怕贪心。", "转场多了，每个点都只看个皮毛。"],
        adjustButtons: ["我不想走太远", "今天下雨了", "想改成寺庙版", "只保古城版"]
      });
    },
    "晋中": () => {
      const countyMode = wantsAncient || wantsPhoto;
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: "平遥古城主线｜城墙 + 票号 + 县衙 + 夜景",
          keyword: "晋中短线最值的是把平遥看完整",
          commute: "高铁到平遥后，以步行 + 短打车最省心。",
          intensity: easyMode ? "低" : "中",
          budget: "晋中短线的钱最该花在古城内外住对位置和一顿稳妥晚饭上。",
          morning: "上午进平遥古城，先看城墙、日昇昌、县衙，把平遥这座城的骨架先抓住。",
          lunch: "午饭在南大街、衙门街一带找热饭，平遥牛肉、碗托适合搭配，不建议全吃成冷口小吃。",
          afternoon: countyMode ? "下午补双林寺或镇国寺二选一，古建方向更完整。" : "下午继续古城深看，别急着拉乔家或别的外围点。",
          evening: "晚上留给古城夜景和慢慢逛街，平遥最值的就是天黑后的城里气氛。",
          stay: "想体验就住古城内；想睡得更稳就住古城外停车、打车方便的位置。",
          food: "去哪里吃：南大街、衙门街。吃什么：平遥牛肉、碗托、栲栳栳。怎么点：一顿热饭 + 一样地方小吃最稳。",
          wear: "古城石板路多，舒服鞋最重要。",
          booking: "如果补双林寺、镇国寺，先看开放时间和往返距离。",
          why: "晋中短线最怕把平遥主线没看明白，就先被外围大院拖走。",
          coreStops: "平遥先抓城墙、票号、县衙，不要只逛商业街。",
          photoTip: "平遥傍晚到夜景最出片，城墙白天和傍晚都值得留时间。",
          skipTip: "可以果断放弃：同一天再硬塞乔家大院。",
          peopleNote: "平遥真正的好玩，不是买东西，而是把古城系统看明白。",
          reminder: "古城石板路拖箱子很难走，先放行李再逛。",
          badWeather: "下雨时把重点压在票号、县衙、室内点和顺路逛吃。",
          localTip: "会排晋中的人，短线一定先保平遥，而不是大院乱拼。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: "平遥古城｜城墙 + 票号 + 县衙 + 夜景",
            keyword: "先把平遥整座城看成系统，不要只逛街",
            commute: "住进古城或古城边后，以步行为主最顺。",
            intensity: easyMode ? "低" : "中",
            budget: "今天的钱优先给门票、住对位置和晚饭。",
            morning: "上午进古城，优先城墙、日昇昌、县衙，把平遥城市系统先看起来。",
            lunch: "中午在南大街、衙门街附近找热饭，平遥牛肉可以配主食和热菜一起吃。",
            afternoon: "下午继续古城深看，状态好再补一个寺观点，不拉乔家。",
            evening: "晚上把平遥夜景留出来慢慢走，别太赶。",
            stay: "古城内外都行，但第一晚尽量住离主线近的地方。",
            food: "去哪里吃：南大街、衙门街。吃什么：平遥牛肉、碗托、栲栳栳。怎么点：热菜主食 + 一样特色小吃。",
            wear: "石板路多，鞋一定要能走。",
            booking: "古城通票和开门时间提前看。",
            why: "晋中两天版第一天最值的，是把平遥作为完整古城看，而不是把县域外围点硬塞进来。",
            coreStops: "平遥的重点是城墙、票号、县衙共同构成的明清城市系统。",
            photoTip: "平遥夜景和晨光都好拍，但夜景更有记忆点。",
            skipTip: "可以果断放弃：第一天再开乔家大院远线。",
            peopleNote: "平遥第一天越专注，第二天越从容。",
            reminder: "别把平遥玩成只会逛商业街。",
            badWeather: "雨天就把重点放在票号、县衙、室内展馆。",
            localTip: "真正懂晋中的排法，第一天一定只保平遥。"
          }),
          createDayPlan({
            day: "Day2",
            title: countyMode ? "双林寺 / 镇国寺 二选一 + 回城收尾" : "乔家大院轻补 + 返回平遥 / 晋中",
            keyword: countyMode ? "第二天把真正值的古建补足" : "第二天只保一个外围主角就够",
            commute: countyMode ? "打车或包车更顺" : "大院版更适合早出发、早回城",
            intensity: easyMode ? "低" : "中",
            budget: "今天不靠多加点位提高价值，只保一个外围主角。",
            morning: countyMode ? "上午去双林寺或镇国寺二选一，想看古建就别两边都赶。" : "上午去乔家大院，早点到能避开一点人流。",
            lunch: "午饭顺路热饭，别把第二天吃成赶路配餐。",
            afternoon: countyMode ? "下午回平遥或晋中市区轻松收尾。" : "下午回城，不再补第二条外围线。",
            evening: "晚上按返程或休息节奏收口。",
            stay: "如果继续住，还是原区域最顺。",
            food: "去哪里吃：回城顺路馆子。吃什么：热汤面、家常热菜、再补一份牛肉或碗托。怎么点：顺路、热乎就对了。",
            wear: "继续穿舒服鞋。",
            booking: "外围寺院和大院都要看营业时间。",
            why: countyMode ? "晋中古建线最怕双林寺、镇国寺、乔家全塞一天，最后每个都看不透。" : "乔家适合单独补，但不值得和很多外围点一起乱拼。",
            coreStops: countyMode ? "外围古建只保一个主角。" : "今天主角就是乔家大院，不再另开多条线。",
            photoTip: "外围点尽量上午看，下午回城更舒服。",
            skipTip: "可以果断放弃：第二天硬补第三个外围点。",
            peopleNote: "晋中两天版第二天最值的是克制。",
            reminder: "第二天最容易坏掉的，是觉得还有空就一直加点。",
            badWeather: "雨天就减少外围线，把重点压回平遥室内点。",
            localTip: "会排晋中的人，第二天通常只保一个外围主角。"
          })
        );
        appendExtendedDays(dailyPlan, "晋中", countyMode ? "双林寺或镇国寺再深看" : "平遥古城晨逛", "平遥古城、晋中主商圈", "晋中不适合最后一天再乱开外围线。");
      }
      return finalizeConcreteCityResult({
        status: "ok",
        destination,
        title: `晋中${appState.days}${countyMode ? "平遥古建线" : "平遥古城线"}`,
        profile: countyMode ? "你这次更适合把平遥古城和真正值的寺观古建分天看，不建议古城、大院、寺院乱混。" : "晋中最值的是把平遥古城看完整，再决定要不要补一个外围主角。",
        routeNodes: countyMode ? ["晋中", "平遥古城", "双林寺"] : ["晋中", "平遥古城", "乔家大院"],
        tags: ["平遥", countyMode ? "古建" : "古城", appState.days],
        fitReason: ["晋中最适合围绕平遥来排。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合古城和外围分天走。`],
        dailyPlan,
        avoid: ["这次不建议平遥、乔家、双林寺、镇国寺同天全塞。", "短线里不建议把晋中玩成县域赶场。"],
        traffic: ["平遥古城内以步行为主。", "双林寺、镇国寺、乔家大院更适合打车或自驾顺路串。"],
        stayTips: ["想体验就住平遥古城内，想休息更稳就住古城外。", "拖行李时别硬钻深巷，先放酒店再逛。"],
        mealAdvice: ["平遥牛肉适合搭配正餐，不建议空口当一顿。", "碗托更适合当补充，不适合顶全天主食。"],
        weather: ["古城版雨天也能玩，但石板路更滑。", "夏天中午古城暴晒，下午和傍晚更舒服。"],
        clothing: ["舒服鞋最重要。", "雨天一定避开滑底鞋。"],
        spotGuides: ["平遥重点不是商业街，而是整座明清城市系统。", "双林寺、镇国寺更适合古建方向的人单独留时间。"],
        localWarnings: ["晋中最怕只逛街不看主线。", "第二天最怕觉得外围都顺路，最后全程赶路。"],
        adjustButtons: ["我不想走太远", "今天下雨了", "想改成古建版", "只保平遥版"]
      });
    },
    "忻州": () => {
      const faithMode = wantsFaith || wantsAncient;
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: faithMode ? "五台山礼佛主线｜台怀镇寺庙一线" : "忻州古城 + 雁门关二选一",
          keyword: faithMode ? "五台山更适合慢，不适合赶" : "忻州短线先保一条主线",
          commute: faithMode ? "五台山版更适合住一晚或至少整天安排" : "市区版顺路打车最稳",
          intensity: easyMode ? "低" : "中",
          budget: "忻州的钱更该花在顺路交通和别把自己赶散上。",
          morning: faithMode ? "上午进五台山或台怀镇主寺一线，别一上来就想着把很多寺都扫完。" : "上午先看忻州古城或直接走雁门关，二选一就够。",
          lunch: "中午找热饭，五台山方向和边塞方向都不适合空着肚子硬走。",
          afternoon: faithMode ? "下午继续显通寺、塔院寺、菩萨顶这一线，只保最值的核心寺庙。" : "下午把上午那条主线看完整，不再再开第二条线。",
          evening: faithMode ? "晚上早点收，五台山不是夜里乱跑的地方。" : "晚上回主商圈吃一顿稳妥晚饭，不折返。",
          stay: faithMode ? "五台山更适合至少住一晚。" : "市区住主商圈最省心。",
          food: "去哪里吃：台怀镇顺路馆子或忻州主商圈。吃什么：热汤面、家常热菜。怎么点：先保热乎，别只靠零散小吃。",
          wear: "五台山和雁门关方向早晚更冷，外套一定要带。",
          booking: "寺院和景区开放时间提前看，五台山方向更要早出发。",
          why: "忻州最怕把五台山、雁门关、古城全混成同一天，最后哪里都没看透。",
          coreStops: faithMode ? "五台山今天只保主寺一线，不扫庙。" : "雁门关或古城今天只保一个主线主角。",
          photoTip: "五台山晨间和傍晚更舒服；雁门关也更适合早一点或晚一点。",
          skipTip: "可以果断放弃：一天里五台山 + 雁门关全塞。",
          peopleNote: "忻州的价值在慢和敬畏，不在数量。",
          reminder: "五台山不是普通景区打卡，节奏一定要降下来。",
          badWeather: "坏天气时优先留在寺院线或市区，不硬走山路户外。",
          localTip: "会排忻州的人，五台山一定单独成线。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: faithMode ? "五台山｜显通寺 + 塔院寺 + 菩萨顶主线" : "忻州古城 + 雁门关顺路版",
            keyword: faithMode ? "礼佛线第一天只保主寺主线" : "忻州第一天先抓最有辨识度的内容",
            commute: faithMode ? "五台山适合住一晚，不建议当天来回硬赶。" : "忻州古城和雁门关分主次，别乱折返。",
            intensity: easyMode ? "低" : "中",
            budget: "今天的钱花在顺路交通和住对地方上最值。",
            morning: faithMode ? "上午从显通寺、塔院寺、菩萨顶这一线开始，先保最核心的礼佛主线。" : "上午先看雁门关或忻州古城核心段，按你的主线来。",
            lunch: "午饭顺路热饭，别把第一天吃散。",
            afternoon: faithMode ? "下午继续台怀镇主寺一线，不跳很多小庙。" : "下午把上午那条主线看完整，不再开第二条大线。",
            evening: faithMode ? "晚上住五台山或早点回酒店，礼佛线不适合拖到太晚。" : "晚上回主商圈收尾。",
            stay: faithMode ? "五台山建议住一晚。" : "住忻州主商圈最稳。",
            food: "去哪里吃：台怀镇顺路馆子或忻州主商圈。吃什么：热汤面、家常热菜。怎么点：先保热饭。",
            wear: "保暖外套 + 舒服鞋最重要。",
            booking: "五台山方向一定早出发；寺院和景区开放时间提前看。",
            why: "忻州的第一天最怕看起来景点都不远，最后全耗在转场和爬坡上。",
            coreStops: faithMode ? "五台山只保主寺一线。" : "古城和边塞线今天只保一个主角。",
            photoTip: "五台山和雁门关都更适合早晚光线。",
            skipTip: "可以果断放弃：第一天再硬加很多分散小寺或边塞点。",
            peopleNote: "忻州这条线最怕内容多、节奏快。",
            reminder: "带长辈或孩子时，五台山更要主动减内容。",
            badWeather: "天气差就把重点放在主寺或古城，不走山路远线。",
            localTip: "真正舒服的忻州排法，一定先保一条最值主线。"
          }),
          createDayPlan({
            day: "Day2",
            title: faithMode ? "佛光寺 / 南禅寺 二选一 + 收尾" : "雁门关 / 古城二补一收尾",
            keyword: "第二天只保一个顺路补点，别贪多",
            commute: driveFriendly ? "自驾或包车更顺" : "非自驾版更适合只保顺路一补",
            intensity: "低",
            budget: "今天的钱不用花在多点位，只保一个真正值的补充。",
            morning: faithMode ? "上午佛光寺或南禅寺二选一，想看古建就别两边都赶。" : "上午补雁门关或古城没看够的一部分，只保一个主角。",
            lunch: "午饭顺路热饭。",
            afternoon: "下午回到住处或返程区域收尾，不再加重内容。",
            evening: "返程或休息。",
            stay: "通常不再换酒店。",
            food: "去哪里吃：返程顺路馆子。吃什么：热汤面、家常热菜。怎么点：顺路、热乎就够。",
            wear: "继续保暖，山里和边塞方向风感都更强。",
            booking: "返程时间和景区开放时间反推安排。",
            why: "忻州第二天最怕看到地图上都不远，就一直加，最后把慢线玩成赶场。",
            coreStops: "第二天只保一个真正值的补点。",
            photoTip: "第二天顺手拍就够，不值得为了照片再绕路。",
            skipTip: "可以果断放弃：第二天再开第二条山路或边塞线。",
            peopleNote: "忻州第二天的价值在顺，不在满。",
            reminder: "五台山和边塞线都不适合最后半天临时硬加。",
            badWeather: "坏天气时直接压缩到主寺或主商圈。",
            localTip: "会排忻州 2 天的人，第二天通常都很克制。"
          })
        );
        appendExtendedDays(dailyPlan, "忻州", faithMode ? "台怀镇慢补一段" : "忻州古城再走一段", "忻州主商圈、台怀镇", "忻州不是内容越多越有价值。");
      }
      return finalizeConcreteCityResult({
        status: "ok",
        destination,
        title: `忻州${appState.days}${faithMode ? "五台山礼佛线" : "边塞古城线"}`,
        profile: faithMode ? "你这次更适合五台山慢线。重点不是扫寺，而是把主寺一线、住宿和体力节奏排顺。" : "忻州这次更适合古城 / 雁门关方向的边塞线，不建议和五台山混排。",
        routeNodes: faithMode ? ["忻州", "五台山", "台怀镇主寺"] : ["忻州", "雁门关", "忻州古城"],
        tags: [faithMode ? "礼佛" : "边塞", "慢线", appState.days],
        fitReason: ["忻州更适合先选一条主线。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合把五台山和边塞分开。`],
        dailyPlan,
        avoid: ["这次不建议五台山、雁门关、古城同天全塞。", "带长辈或孩子时不建议大范围户外步行。"],
        traffic: ["五台山更适合至少住一晚。", "雁门关版更适合顺路自驾或打车。"],
        stayTips: ["五台山方向建议住一晚。", "市区版住主商圈最省心。"],
        mealAdvice: ["五台山和边塞线都更适合先保热饭。", "不要把整天都吃成零碎小吃。"],
        weather: ["五台山、朔北方向体感明显更冷。", "下雨和大风时主动缩短户外线。"],
        clothing: ["防风外套、长裤、舒服鞋都重要。", "山区不要轻装。"],
        spotGuides: ["五台山更适合看主寺线，不是扫寺。", "雁门关适合单独留半天，不适合顺手一蹭。"],
        localWarnings: ["忻州最怕主线不清。", "五台山礼佛线最怕赶。"],
        adjustButtons: ["我不想走太远", "今天下雨了", "想改成礼佛版", "只保古城版"]
      });
    },
    "临汾": () => {
      const riverMode = wantsMountain && driveFriendly;
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: riverMode ? "壶口瀑布主线｜黄河感一条线走顺" : "广胜寺 + 洪洞大槐树｜临汾人文稳妥线",
          keyword: riverMode ? "壶口值得单独成线" : "临汾短线先抓真正有代表性的历史线",
          commute: riverMode ? "壶口方向更适合自驾或包车" : "广胜寺 + 洪洞更适合顺路串联",
          intensity: easyMode ? "低" : "中",
          budget: "临汾的钱更该花在顺路交通和景区间不折返上。",
          morning: riverMode ? "上午早点去壶口瀑布，黄河线越晚越容易累和晒。" : "上午先去广胜寺，把临汾最像样的人文核心先看明白。",
          lunch: "午饭顺路热饭，景区小吃只当补充。",
          afternoon: riverMode ? "下午继续黄河主线，看完就收，不再拉别的远点。" : "下午补洪洞大槐树，顺路把根祖文化这一线补完整。",
          evening: "晚上回主商圈或住处好好吃一顿，不再折返。",
          stay: "住临汾主商圈或第二天出发顺的区域最稳。",
          food: "去哪里吃：主商圈或景区回城顺路。吃什么：面食、热菜、地方小吃搭配。怎么点：先热饭，再补特色。",
          wear: "舒服鞋、外套、防晒都要带。",
          booking: "壶口和寺庙线都要尽量早点出发。",
          why: "临汾最怕把壶口、广胜寺、洪洞和更多晋南点全塞同一天。",
          coreStops: riverMode ? "壶口今天就是唯一主角。" : "广胜寺和洪洞今天只保这条人文主线。",
          photoTip: "壶口上午更稳，寺院和人文线顺手拍即可。",
          skipTip: "可以果断放弃：短线里再硬塞小西天或更远的晋南点。",
          peopleNote: "临汾的价值在主线清楚，不在内容多。",
          reminder: "景区之间看着都在晋南，但真实转场不短。",
          badWeather: "下雨时更适合广胜寺这类相对稳妥的人文线，黄河线主动收缩。",
          localTip: "会排临汾的人，要么单做壶口，要么老老实实走广胜寺 + 洪洞。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: riverMode ? "壶口瀑布整天主线" : "广胜寺 + 洪洞大槐树｜人文主线",
            keyword: riverMode ? "壶口整天排才不狼狈" : "先把临汾最有代表性的历史主线看明白",
            commute: riverMode ? "壶口更适合整天安排" : "广胜寺和洪洞顺路串最稳",
            intensity: easyMode ? "低" : "中",
            budget: "今天的钱花在景区交通和一顿稳妥正餐上最值。",
            morning: riverMode ? "上午早点去壶口，第一段状态留给黄河主线。" : "上午先去广胜寺，重点看建筑和历史主线。",
            lunch: "中午顺路热饭，不在景区边乱找零散吃。",
            afternoon: riverMode ? "下午继续壶口主线，看完就回，不再加远点。" : "下午补洪洞大槐树，把根祖文化线看完整。",
            evening: "晚上回主商圈收尾，好好吃一顿。",
            stay: "住临汾主商圈或返程顺路位置最稳。",
            food: "去哪里吃：主商圈或回城顺路馆子。吃什么：面食、热菜、地方小吃搭配。怎么点：先保一顿完整热饭。",
            wear: "外套、防晒、舒服鞋都重要。",
            booking: "壶口和寺院线都别晚出发。",
            why: "临汾第一天最怕两条主线一起混，结果大半时间都在车上。",
            coreStops: riverMode ? "壶口今天只做黄河主线。" : "广胜寺 + 洪洞今天就是完整的人文主线。",
            photoTip: "壶口更适合上午；人文线顺手拍就够。",
            skipTip: "可以果断放弃：第一天再加更多晋南远点。",
            peopleNote: "临汾这条线真正值的是顺和稳。",
            reminder: "晋南看起来是一个区域，真实转场不能低估。",
            badWeather: "雨天优先人文线，黄河线收缩。",
            localTip: "临汾做得舒服的人，第一天一定只保一条主线。"
          }),
          createDayPlan({
            day: "Day2",
            title: riverMode ? "广胜寺 / 洪洞轻补一条 + 回程" : "壶口瀑布 / 小西天 二选一补充",
            keyword: "第二天只补一个真正值的方向",
            commute: riverMode ? "回城顺路补一个轻点最稳" : driveFriendly ? "自驾或包车更适合补外线" : "非自驾版更适合只保一个顺路点",
            intensity: "低",
            budget: "今天不靠加点位提高价值，只保一个外补方向。",
            morning: riverMode ? "上午补广胜寺或洪洞没看够的一小段。" : "上午壶口瀑布或小西天二选一，只保一个主角。",
            lunch: "午饭顺路热饭。",
            afternoon: "下午按返程时间收尾，不再开第二条外线。",
            evening: "返程。",
            stay: "通常不再换酒店。",
            food: "去哪里吃：返程顺路馆子。吃什么：热汤面、家常热菜。怎么点：顺路、热乎即可。",
            wear: "继续以舒服鞋和外套为主。",
            booking: "返程时间和外线开放时间提前反推。",
            why: "临汾第二天最怕既想补黄河，又想补更多人文，最后整条线被拖散。",
            coreStops: "今天只保一个补充方向。",
            photoTip: "顺手拍就够，不值得为照片再重开一条线。",
            skipTip: "可以果断放弃：第二天临时再开第三条晋南外线。",
            peopleNote: "临汾第二天的价值在收口，不在补满。",
            reminder: "别把最后半天变成整趟最赶的一段。",
            badWeather: "天气不好时直接压缩补点。",
            localTip: "会排临汾 2 天线的人，第二天通常都很克制。"
          })
        );
        appendExtendedDays(dailyPlan, "临汾", riverMode ? "洪洞大槐树或广胜寺" : "临汾主商圈再逛一段", "临汾主商圈", "临汾最后一天不适合再开远线。");
      }
      return finalizeConcreteCityResult({
        status: "ok",
        destination,
        title: `临汾${appState.days}${riverMode ? "黄河主线" : "人文稳妥线"}`,
        profile: riverMode ? "你这次更适合把壶口瀑布单独成线，再决定要不要补临汾人文，不建议混成赶场。" : "临汾更适合广胜寺 + 洪洞这条稳妥人文线，看完再决定是否补壶口。",
        routeNodes: riverMode ? ["临汾", "壶口瀑布", "黄河主线"] : ["临汾", "广胜寺", "洪洞大槐树"],
        tags: [riverMode ? "黄河" : "人文", "晋南", appState.days],
        fitReason: ["临汾更适合一条清晰主线。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合把壶口和人文线拆开。`],
        dailyPlan,
        avoid: ["这次不建议壶口、广胜寺、洪洞、小西天同天全塞。", "短线里不建议临时再拉运城。"],
        traffic: ["壶口方向更适合自驾或包车。", "广胜寺 + 洪洞更适合顺路打车串联。"],
        stayTips: ["住主商圈或第二天出发顺的区域最稳。", "别为了靠近某个外线点把自己住偏。"],
        mealAdvice: ["回到临汾主商圈后，再补一顿晋南热菜更稳。", "景区小吃适合补嘴，不适合顶全天。"],
        weather: ["黄河线注意防晒和风感。", "下雨时主动收缩户外长线。"],
        clothing: ["舒服鞋、外套、防晒都要带。", "雨天注意防滑。"],
        spotGuides: ["广胜寺和洪洞是临汾人文主线的核心。", "壶口更适合单独成一天，不适合顺手一蹭。"],
        localWarnings: ["临汾最怕主线混乱。", "晋南看着近，真实转场不短。"],
        adjustButtons: ["我不想走太远", "今天下雨了", "想改成壶口版", "只保人文版"]
      });
    },
    "运城": () => {
      const saltMode = wantsPhoto || wantsMountain;
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: saltMode ? "盐湖 + 市区收尾｜风景版" : "解州关帝庙 + 永乐宫｜晋南古建主线",
          keyword: saltMode ? "风景线和古建线要分主次" : "运城短线先抓最值的古建主线",
          commute: driveFriendly ? "自驾更顺" : "非自驾版更适合古建主线",
          intensity: easyMode ? "低" : "中",
          budget: "运城的钱花在顺路交通和一顿完整晋南正餐上最值。",
          morning: saltMode ? "上午先去盐湖方向，把最好状态留给风景主线。" : "上午先去解州关帝庙，把运城最有辨识度的古建主线立住。",
          lunch: "午饭顺路解决，别把盐湖边零食或景区小吃当正式午饭。",
          afternoon: saltMode ? "下午回市区轻松收尾，不再加很多远点。" : "下午补永乐宫，把晋南古建主线看完整。",
          evening: "晚上回主商圈吃一顿像样晚饭，不折返。",
          stay: "住运城主商圈最稳。",
          food: "去哪里吃：主商圈或景区回城顺路。吃什么：晋南面食、羊肉泡、热菜。怎么点：先保一顿完整正餐。",
          wear: "舒服鞋 + 外套最实用；风景线别忘防晒。",
          booking: "古建线和风景线都别晚出发。",
          why: "运城最怕关帝庙、永乐宫、盐湖、鹳雀楼全都想碰，最后全在路上。",
          coreStops: saltMode ? "今天风景线只保盐湖一个主角。" : "今天古建线只保关帝庙 + 永乐宫这一条主线。",
          photoTip: "盐湖更适合天气好的时段，古建线顺手拍就够。",
          skipTip: "可以果断放弃：短线里再硬塞鹳雀楼、普救寺。",
          peopleNote: "运城真正值的是古建或风景分主次，不是全都碰一下。",
          reminder: "晋南的点看着都在一片，真实路程不要低估。",
          badWeather: "下雨时更适合古建线，盐湖版主动压缩。",
          localTip: "会排运城的人，通常先保古建主线，再看要不要单独补盐湖。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: "解州关帝庙 + 永乐宫｜晋南古建主线",
            keyword: "先把运城真正有门道的古建看扎实",
            commute: "古建主线更适合顺路打车或自驾。",
            intensity: easyMode ? "低" : "中",
            budget: "今天的钱花在顺路交通和一顿完整晋南正餐上最值。",
            morning: "上午先去解州关帝庙，先把运城最有辨识度的关公文化和古建线看明白。",
            lunch: "中午顺路热饭，不把景区零食当主餐。",
            afternoon: "下午补永乐宫，把壁画和晋南古建主线接完整。",
            evening: "晚上回运城市区好好吃一顿，不再折返。",
            stay: "住运城主商圈最稳。",
            food: "去哪里吃：运城主商圈。吃什么：晋南面食、羊肉泡、热菜。怎么点：先一顿完整正餐，再补小吃。",
            wear: "舒服鞋 + 外套最实用。",
            booking: "古建线早点出发，注意景区开放时间。",
            why: "运城第一天最值的是先保关帝庙和永乐宫，不要一上来就古建风景乱混。",
            coreStops: "关帝庙和永乐宫今天就是完整主线。",
            photoTip: "古建线顺手拍细节即可，不用为了照片频繁折返。",
            skipTip: "可以果断放弃：第一天再临时拉盐湖、鹳雀楼。",
            peopleNote: "运城第一天要把晋南古建看扎实。",
            reminder: "景区之间分散，别以为都在运城就很顺手。",
            badWeather: "雨天正好更适合古建线。",
            localTip: "会排运城 2 天的人，第一天通常先保古建主线。"
          }),
          createDayPlan({
            day: "Day2",
            title: saltMode ? "盐湖半天 + 市区舒服收尾" : "鹳雀楼 / 普救寺 二选一补充",
            keyword: saltMode ? "第二天把风景单独成半天就够" : "第二天只补一个外线方向更稳",
            commute: saltMode ? "风景版更适合天气好时去" : driveFriendly ? "自驾版更适合外线补点" : "非自驾版更适合只保一个顺路点",
            intensity: "低",
            budget: "今天不靠多点位提高价值，只保一个外补方向。",
            morning: saltMode ? "上午去盐湖，把风景线单独当成半天，不和古建混排。" : "上午鹳雀楼或普救寺二选一，只保一个主角。",
            lunch: "午饭顺路热饭。",
            afternoon: "下午回市区轻松收尾，不再开第二条远线。",
            evening: "返程或休息。",
            stay: "通常不再换酒店。",
            food: "去哪里吃：回城顺路馆子。吃什么：热菜、面食。怎么点：顺路、热乎就够。",
            wear: "风景线注意防晒，古建线继续以舒服鞋为主。",
            booking: "天气和返程时间反推安排。",
            why: "运城第二天最怕的是昨天看完古建，今天又想盐湖、鹳雀楼、普救寺一起补。",
            coreStops: "今天只保一个真正值的补充方向。",
            photoTip: "盐湖更适合留给天气好的时段。",
            skipTip: "可以果断放弃：第二天再临时拉第三条外线。",
            peopleNote: "运城两天版最重要的是古建和风景分天走。",
            reminder: "不要让第二天变成补不完的清单。",
            badWeather: "天气不好时直接收掉风景线。",
            localTip: "真正舒服的运城 2 天线，第二天通常只保一个风景方向。"
          })
        );
        appendExtendedDays(dailyPlan, "运城", saltMode ? "盐湖再看一段" : "运城老城再逛一段", "运城主商圈", "运城不适合最后一天再乱开晋南远线。");
      }
      return finalizeConcreteCityResult({
        status: "ok",
        destination,
        title: `运城${appState.days}${saltMode ? "古建 + 盐湖线" : "晋南古建线"}`,
        profile: "运城最值的是把关帝庙、永乐宫这条晋南古建主线排顺，再决定是否单独补盐湖或风景点，不建议一天里古建和风景全混排。",
        routeNodes: saltMode ? ["运城", "解州关帝庙", "盐湖"] : ["运城", "解州关帝庙", "永乐宫"],
        tags: ["晋南", "古建", appState.days],
        fitReason: ["运城更适合古建主线优先。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合古建和风景分天走。`],
        dailyPlan,
        avoid: ["这次不建议同天再塞盐湖、鹳雀楼、普救寺多条远线。"],
        traffic: ["运城更适合顺路打车或自驾。"],
        stayTips: ["住运城主商圈最稳。"],
        mealAdvice: ["运城市区更适合安排一顿完整晋南正餐。", "不要把盐湖边零食当晚饭。"],
        weather: ["风景线注意防晒和风感。"],
        clothing: ["舒服鞋 + 外套最实用。"],
        spotGuides: ["关帝庙和永乐宫是运城古建主线的核心。"],
        localWarnings: ["运城最怕古建和风景乱拼。"],
        adjustButtons: ["我不想走太远", "今天下雨了", "想改成盐湖版", "只保古建版"]
      });
    },
    "长治": () => {
      const mode = wantsAncient ? "ancient" : (wantsMountain && driveFriendly ? "mountain" : "city");
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: mode === "ancient" ? "上党门 + 法兴寺主线｜古建入门版" : mode === "mountain" ? "八泉峡主线｜太行山水整天版" : "上党门 + 长治博物馆 + 老城晚饭",
          keyword: mode === "ancient" ? "长治古建短线先保真正有门道的点" : mode === "mountain" ? "八泉峡值得单独成一天" : "先把上党文化和城市主线看明白",
          commute: mode === "mountain" ? "八泉峡更适合自驾或包车整天安排" : "市区内打车 + 步行最省心",
          intensity: easyMode ? "低" : mode === "mountain" ? "中高" : "中低",
          budget: "长治的钱更该花在顺路交通和一顿稳妥热饭上。",
          morning: mode === "ancient" ? "上午先去上党门，再看法兴寺或一个真正值的古建点，别一上来就县域乱跳。" : mode === "mountain" ? "上午早点去八泉峡，把最好的体力留给峡谷主线。" : "上午先去上党门，先把长治这座城的骨架立住。",
          lunch: "午饭先保热饭，刀削面、驴肉甩饼、家常热菜都比全天小吃拼盘更稳。",
          afternoon: mode === "ancient" ? "下午回长治博物馆或老城收尾，把古建和上党文化对起来。" : mode === "mountain" ? "下午继续八泉峡主线，看完就回，不再加第二条远线。" : rainyMode ? "下午转长治博物馆，雨天也不狼狈。" : "下午补长治博物馆或老城顺路一线，不再拉太行远线。",
          evening: "晚上在潞州区老城或主商圈吃一顿稳妥晚饭，早点收状态。",
          stay: "住潞州区老城片区、上党门周边或主商圈最顺。",
          food: "去哪里吃：潞州区老城、主商圈。吃什么：驴肉甩饼、刀削面、过油肉、热菜。怎么点：一顿热菜正餐 + 一样地方小吃最稳。",
          wear: mode === "mountain" ? "太行方向更凉，外套、防晒和舒服鞋都要带。" : "长治春秋早晚温差明显，市区也建议带件外套。",
          booking: "博物馆、峡谷和古建线都先看开放时间，别压到闭馆边上。",
          why: mode === "mountain" ? "长治最怕把市区文化线和太行山水线硬塞同一天，最后大半时间都在路上。" : "长治真正值的是先把上党门和城市主线看明白，再决定要不要补别的。",
          coreStops: mode === "ancient" ? "今天只保一个真正值的古建主角。" : mode === "mountain" ? "八泉峡今天就是唯一主角。" : "上党门和长治博物馆就是今天的完整主线。",
          photoTip: mode === "mountain" ? "八泉峡天气好时更出片，尽量早点进景区。" : "上党门和老城傍晚更有味道。",
          skipTip: "可以果断放弃：短线里又加太行又加县域古建。",
          peopleNote: "长治最怕内容多、主线乱。",
          reminder: "上党门、市区线看起来轻松，最怕自己临时加远线。",
          badWeather: "坏天气就把重点压在长治博物馆 + 老城顺路逛吃。",
          localTip: "懂长治的人，市区、太行、古建一定分主次，不会一天乱混。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: mode === "ancient" ? "上党门 + 长治博物馆 + 法兴寺主线" : mode === "mountain" ? "长治市区收状态 + 老城晚饭" : "上党门 + 长治博物馆 + 老城晚饭",
            keyword: mode === "ancient" ? "先把长治城市主线和古建入口对起来" : mode === "mountain" ? "第一天先把状态收好，第二天整给八泉峡" : "先把上党文化主线立住",
            commute: mode === "mountain" ? "第一天不重开远线" : "市区内打车最省心",
            intensity: "低",
            budget: "第一天的钱优先花在住对片区和热饭上。",
            morning: mode === "ancient" ? "上午先看上党门，先把长治这座城的骨架立住。" : "上午先看上党门，顺着老城一线慢慢走，先把长治主线看明白。",
            lunch: "午饭在老城或主商圈先吃一顿稳妥正餐。",
            afternoon: rainyMode ? "下午转长治博物馆，雨天更稳。" : "下午补长治博物馆，把上党文化和第二天内容对起来。",
            evening: "晚上回老城或主商圈好好吃饭，早点收，为第二天留体力。",
            stay: "住潞州区老城、上党门周边或主商圈最顺。",
            food: "去哪里吃：老城、主商圈。吃什么：刀削面、驴肉甩饼、热菜。怎么点：先热饭，再补特色。",
            wear: "长治市区也建议带件外套。",
            booking: "博物馆开放时间提前看。",
            why: "长治第一天更适合先把城市主线看明白，而不是一上来就拉太行或县域远线。",
            coreStops: "上党门 + 长治博物馆就是第一天的主线。",
            photoTip: "老城傍晚更有气氛。",
            skipTip: "可以果断放弃：第一天就硬塞八泉峡或多个县域古建。",
            peopleNote: "长治第一天越专注，第二天越舒服。",
            reminder: "长治最容易坏掉的，是临时加远线。",
            badWeather: "坏天气时正好把重点放在长治博物馆 + 老城。",
            localTip: "第一次来长治，先走上党门 + 老城通常最不容易踩空。"
          }),
          createDayPlan({
            day: "Day2",
            title: mode === "ancient" ? "法兴寺 / 崇庆寺 二选一深看" : mode === "mountain" ? "八泉峡整天主线" : "长治外围轻补｜只保一个顺路主角",
            keyword: mode === "ancient" ? "古建线第二天只保一个真正值的点" : mode === "mountain" ? "八泉峡值得单独成一天" : "第二天只补一个顺路方向",
            commute: mode === "mountain" || mode === "ancient" ? "自驾或包车更稳" : "顺路打车即可",
            intensity: mode === "mountain" ? (easyMode ? "中" : "中高") : "低",
            budget: "第二天的钱最怕花在乱加点位上。",
            morning: mode === "ancient" ? "上午法兴寺或崇庆寺二选一，只保一个真正能看懂的古建点。" : mode === "mountain" ? "上午早点进八泉峡，把最好的体力留给峡谷主线。" : "上午补一个顺路外围点，比如法兴寺轻量版或老城没看够的一段。",
            lunch: "午饭顺路热饭，别空着肚子赶线。",
            afternoon: mode === "ancient" ? "下午看完就回城收尾，不再加第二个县域点。" : mode === "mountain" ? "下午继续八泉峡主线，看完就回，不再加别的远线。" : "下午回主商圈轻松收尾。",
            evening: "晚上按返程或休息节奏收口。",
            stay: "通常不再换酒店。",
            food: "去哪里吃：回城顺路馆子。吃什么：热菜、汤面、驴肉甩饼。怎么点：顺路、热乎即可。",
            wear: mode === "mountain" ? "峡谷线外套、防晒和舒服鞋都要带。" : "继续穿舒服鞋和薄外套。",
            booking: "外线点一定反推返程时间。",
            why: mode === "mountain" ? "长治真正值的是把八泉峡单独当成一天，不和市区线混排。" : mode === "ancient" ? "长治古建线最怕第二天既想法兴寺又想崇庆寺，还想再补别的县域点。" : "长治 2 天线第二天最怕“顺手再加一个”，最后整天被拖散。",
            coreStops: mode === "mountain" ? "八泉峡今天就是唯一主角。" : "第二天只保一个最值补充点。",
            photoTip: mode === "mountain" ? "峡谷方向上午更适合拍。" : "今天顺手拍就够，不值得再为照片绕远。",
            skipTip: "可以果断放弃：第二天再开第二条远线。",
            peopleNote: "长治第二天最值的是克制。",
            reminder: "别把第二天玩成补不完的清单。",
            badWeather: mode === "mountain" ? "坏天气时直接把八泉峡收掉，改回长治市区博物馆 + 老城。" : "下雨就压缩到室内或市区顺路线。",
            localTip: "长治 2 天线真正舒服的排法，第二天通常都很克制。"
          })
        );
        appendExtendedDays(dailyPlan, "长治", mode === "mountain" ? "上党门或老城轻补" : "长治博物馆或老城补逛", "潞州区老城、主商圈", "长治最后一天不适合重开太行或县域远线。");
      }
      return finalizeConcreteCityResult({
        status: "ok",
        destination,
        title: `长治${appState.days}${mode === "ancient" ? "古建深度线" : mode === "mountain" ? "太行山水线" : "上党文化线"}`,
        profile: mode === "mountain" ? "你这次更适合走“长治市区收状态 + 八泉峡整天主线”的排法。真正值的不是把市区和峡谷全塞满，而是把八泉峡单独当成一天来走。" : mode === "ancient" ? "你这次更适合走长治古建深度线。重点不是把县域点堆满，而是把法兴寺、崇庆寺这类真正有门道的点排顺、看懂。" : "这次更适合长治市区主线 + 顺路外围补充线。先把上党门和老城看明白，再决定第二天补哪个更顺路。",
        routeNodes: mode === "mountain" ? ["长治", "八泉峡", "上党门"] : mode === "ancient" ? ["长治", "上党门", "法兴寺"] : ["长治", "上党门", "长治博物馆"],
        tags: [mode === "mountain" ? "太行" : mode === "ancient" ? "古建" : "上党文化", appState.days],
        fitReason: ["长治更适合围绕一条主线来排。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合市区、太行、古建分主次。`],
        dailyPlan,
        avoid: ["这次不建议市区、太行、县域古建同天全混。", "短线里不建议临时再拉晋城或别的晋东南远点。"],
        traffic: ["上党门、长治博物馆、市区老街适合打车 + 步行。", "八泉峡、法兴寺、崇庆寺更适合自驾或包车。"],
        stayTips: ["住潞州区老城、上党门周边或主商圈最顺。", "第一晚尽量别住偏。"],
        mealAdvice: ["长治更适合先保一顿热乎正餐，再补驴肉甩饼。", "不要两顿都吃成零散小吃。"],
        weather: ["长治春秋早晚温差明显。", "去太行方向体感会更凉。"],
        clothing: ["外套、舒服鞋都要带。", "太行方向别穿轻薄拍照鞋。"],
        spotGuides: ["上党门适合和长治博物馆放在同一天。", "八泉峡值得单独成线。"],
        localWarnings: ["长治最怕把市区文化线和太行远线硬塞同一天。", "第一次来不建议把所有古建和山水都堆满。"],
        adjustButtons: ["我不想走太远", "今天下雨了", "想改成古建线", "想改成太行线"]
      });
    },
    "晋城": () => {
      const mountainMode = wantsMountain && driveFriendly;
      const dailyPlan = [];
      if (!longStay) {
        dailyPlan.push(createDayPlan({
          day: "推荐",
          title: mountainMode ? "王莽岭主线｜山景版" : "皇城相府 + 玉皇庙｜古堡古建主线",
          keyword: mountainMode ? "山地风景值得单独成线" : "晋城更适合古堡古建主线",
          commute: mountainMode ? "山景版更适合自驾或包车" : "古堡古建线顺路打车更稳",
          intensity: easyMode ? "低" : "中",
          budget: "晋城短线关键是主线选对，不靠乱拉点提高价值。",
          morning: mountainMode ? "上午早点去王莽岭，把最好的体力留给山景主线。" : "上午先去皇城相府，把晋城最代表性的古堡线看明白。",
          lunch: "午饭顺路热饭，不在景区里乱对付。",
          afternoon: mountainMode ? "下午继续王莽岭主线，看完就回，不再加第二条山路。" : "下午补玉皇庙，把晋城古建的门道补足。",
          evening: "晚上回主商圈舒服吃一顿，不折返。",
          stay: "住主商圈或返程顺路区域最稳。",
          food: "去哪里吃：主商圈或景区回城顺路。吃什么：热汤面、家常热菜、高平烧豆腐。怎么点：先热饭，再补特色。",
          wear: mountainMode ? "山地线注意外套、防晒和舒服鞋。" : "古堡古建线也别穿拍照鞋硬走。",
          booking: "山地线和古堡线都要早点出发。",
          why: "晋城一天版最怕古堡、山地、夜游全都想碰，选一条主线反而更值。",
          coreStops: mountainMode ? "王莽岭今天就是唯一主角。" : "皇城相府 + 玉皇庙今天就是完整主线。",
          photoTip: "王莽岭更适合上午或天气好的时段；古堡线顺手拍即可。",
          skipTip: "可以果断放弃：同天再加司徒小镇或第二条山线。",
          peopleNote: "晋城一天版关键在主线清楚。",
          reminder: "古堡和山地看着都诱人，最怕都想要。",
          badWeather: "下雨时更适合古堡古建线，山景版主动收掉。",
          localTip: "晋城一天版最稳的排法，是古堡线和山地线二选一。"
        }));
      } else {
        dailyPlan.push(
          createDayPlan({
            day: "Day1",
            title: "皇城相府 + 玉皇庙｜晋城古堡古建主线",
            keyword: "先把晋城最有辨识度的主线抓住",
            commute: "古堡古建线更适合顺路打车或自驾。",
            intensity: easyMode ? "低" : "中",
            budget: "今天的钱花在顺路交通和一顿稳妥正餐上最值。",
            morning: "上午先去皇城相府，把晋城最代表性的古堡主线看明白。",
            lunch: "中午顺路热饭，不把景区零食当主餐。",
            afternoon: "下午补玉皇庙，把古建门道补足。",
            evening: "晚上回主商圈吃一顿热饭，不再折返。",
            stay: "住主商圈最稳。",
            food: "去哪里吃：主商圈或回城顺路。吃什么：热汤面、家常热菜、高平烧豆腐。怎么点：先一顿完整热饭。",
            wear: "舒服鞋 + 外套最实用。",
            booking: "古堡、古建线早点出发。",
            why: "晋城第一天更适合先保古堡和古建主线，不急着拉山地远线。",
            coreStops: "皇城相府和玉皇庙今天就是整条主线。",
            photoTip: "古堡古建线顺手拍就够。",
            skipTip: "可以果断放弃：第一天再临时加王莽岭。",
            peopleNote: "晋城第一天的价值在把古堡和古建看扎实。",
            reminder: "不要把第一天玩成大转场拼盘。",
            badWeather: "雨天正好更适合古堡古建线。",
            localTip: "会排晋城的人，第一天通常先抓皇城相府主线。"
          }),
          createDayPlan({
            day: "Day2",
            title: mountainMode ? "王莽岭半天 + 回城收尾" : "司徒小镇 / 老街轻补一条",
            keyword: mountainMode ? "第二天把山景单独成半天" : "第二天只补一个轻量方向就够",
            commute: mountainMode ? "自驾或包车更顺" : "主商圈和顺路打车即可",
            intensity: "低",
            budget: "第二天不用靠多加景点提高价值。",
            morning: mountainMode ? "上午去王莽岭，只保这一条山景主线。" : "上午补一个轻量顺路点，比如司徒小镇或老街一段。",
            lunch: "午饭顺路热饭。",
            afternoon: "下午按返程时间收尾，不开第二条线。",
            evening: "返程或休息。",
            stay: "通常不再换酒店。",
            food: "去哪里吃：返程顺路馆子。吃什么：热菜、汤面。怎么点：顺路、热乎即可。",
            wear: mountainMode ? "山景版注意防风外套。" : "继续穿舒服鞋。",
            booking: "山景版反推返程时间。",
            why: mountainMode ? "晋城 2 天版真正舒服的排法，是古堡和山地分天走。" : "轻补版只保一个点，会比到处补更实用。",
            coreStops: "今天只保一个补充方向。",
            photoTip: "王莽岭更适合天气好的时段。",
            skipTip: "可以果断放弃：第二天再临时加第三条周边线。",
            peopleNote: "晋城第二天越克制，越不会赶。",
            reminder: "别让第二天变成补不完的清单。",
            badWeather: "坏天气时直接把山景线收掉。",
            localTip: "晋城 2 天版真正舒服的排法，是古堡和山地分天走。"
          })
        );
        appendExtendedDays(dailyPlan, "晋城", mountainMode ? "玉皇庙或皇城相府补逛" : "老街再走一段", "主商圈", "晋城最后一天不适合再重开山地远线。");
      }
      return finalizeConcreteCityResult({
        status: "ok",
        destination,
        title: `晋城${appState.days}${mountainMode ? "古堡 + 山地线" : "古堡古建线"}`,
        profile: "晋城更适合先抓皇城相府和玉皇庙这条主线，如果你是山地或拍照方向，再把王莽岭单独拉成一天，不建议乱混。",
        routeNodes: mountainMode ? ["晋城", "皇城相府", "王莽岭"] : ["晋城", "皇城相府", "玉皇庙"],
        tags: ["古堡", "古建", appState.days],
        fitReason: ["晋城更适合古堡古建主线优先。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，适合把古堡和山地分天走。`],
        dailyPlan,
        avoid: ["这次不建议皇城相府、玉皇庙、王莽岭同天全塞。"],
        traffic: ["山地线更适合自驾或包车。"],
        stayTips: ["住主商圈最稳。"],
        mealAdvice: ["晋城可以专门试高平烧豆腐，适合当热菜配主食。", "古堡古建线更适合先保一顿热菜正餐。"],
        weather: ["山地线注意风感和天气变化。"],
        clothing: ["舒服鞋最重要。"],
        spotGuides: ["皇城相府和玉皇庙更适合放在同一条主线里。"],
        localWarnings: ["晋城最怕古堡和山地混成赶场线。"],
        adjustButtons: ["我不想走太远", "今天下雨了", "想改成山景版", "只保古堡版"]
      });
    },
    "吕梁": () => {
      const riverMode = wantsMountain || wantsPhoto;
      const townStay = appState.days !== "半天" && appState.days !== "1天";
      const dailyPlan = [];
      dailyPlan.push(createDayPlan({
        day: longStay ? "Day1" : "推荐",
        title: riverMode ? "碛口古镇 + 黄河视角｜吕梁慢线" : "碛口古镇慢游｜把黄河边生活感看明白",
        keyword: riverMode ? "黄河视角和古镇要分主次，不乱切" : "吕梁最值的是古镇慢慢走，不是赶点",
        commute: driveFriendly ? "自驾版更顺" : "非自驾版更适合把重点压回古镇主线",
        intensity: easyMode ? "低" : "中低",
        budget: "吕梁的钱优先花在顺路交通和古镇住对位置上。",
        morning: "上午先去碛口古镇，把码头、老街、黄河边这一整块慢慢串起来。",
        lunch: "中午先保热饭，不要把一天都吃成零散小吃。",
        afternoon: riverMode ? "下午补一个黄河视角点，只保一条最值方向，不到处沾一点。" : "下午继续古镇慢走，状态好再补一个顺路小点，不拉远。",
        evening: townStay ? "晚上留在古镇收尾，天黑后的古镇适合慢慢走，不适合再开车赶远路。" : "晚上早点收，别把吕梁排成夜里还在折返的线。",
        stay: townStay ? "住古镇里或古镇边最值。" : "不住古镇时，住离石主商圈或返程顺路位置更稳。",
        food: "去哪里吃：古镇顺路馆子或离石主商圈。吃什么：黄河沿线家常热菜、热汤面、顺路小吃。怎么点：先保热饭，再补尝鲜。",
        wear: "黄河边早晚风感明显，外套和舒服鞋都要带。",
        booking: "吕梁这条线最重要的不是预约，而是出发时间和回程时间别压太死。",
        why: riverMode ? "吕梁真正值的是古镇和黄河视角慢慢接起来，不是今天古镇、明天又开很多无关远线。" : "古镇慢游版最值的是节奏对，不是把附近能去的点都列一遍。",
        coreStops: "碛口古镇今天就是整条线的核心。",
        photoTip: "黄河边和古镇傍晚最有味道。",
        skipTip: "可以果断放弃：同天再补多条远线观景台。",
        peopleNote: easyMode ? "带长辈或孩子时，吕梁线要主动减内容，古镇慢走比补点更重要。" : "吕梁版最重要的是慢和顺，不是完成度。",
        reminder: "吕梁最容易被低估的不是景点，而是折返和出发太晚。",
        badWeather: "坏天气时先保古镇主线，黄河视角主动收缩。",
        localTip: "会排吕梁的人，通常只保碛口主线，再看天气和时间补一个黄河视角。"
      }));
      if (longStay) {
        dailyPlan.push(createDayPlan({
          day: "Day2",
          title: riverMode ? "黄河视角轻补 + 古镇慢收尾" : "古镇晨逛 + 顺路返程日",
          keyword: "第二天只把昨天没玩够的那一块补圆",
          commute: "围绕古镇和返程顺路安排",
          intensity: "低",
          budget: "第二天不值得再开很多远线。",
          morning: riverMode ? "上午补一个昨天没赶上的黄河视角点，只保一个。" : "上午在古镇再慢慢走一段，把昨天没逛够的地方补完。",
          lunch: "午饭顺路热饭。",
          afternoon: "下午按返程时间收尾，不开新线。",
          evening: "返程。",
          stay: "通常不再换酒店。",
          food: "去哪里吃：古镇顺路馆子。吃什么：热菜、汤面。怎么点：顺路、热乎就够。",
          wear: "继续保暖、防风。",
          booking: "返程时间提前反推。",
          why: "吕梁第二天最怕硬补远线，把整条慢线排成赶路。",
          coreStops: "第二天只补圆，不重开。",
          photoTip: "晨间古镇和黄河边都更柔和。",
          skipTip: "可以果断放弃：第二天再开很多观景台。",
          peopleNote: "吕梁第二天通常都很克制。",
          reminder: "慢线最怕临时起意乱加。",
          badWeather: "坏天气时只保古镇。",
          localTip: "吕梁 2 天线通常都很克制。"
        }));
        appendExtendedDays(dailyPlan, "吕梁", "古镇老街或黄河边再走一段", "碛口古镇、离石主商圈", "吕梁多住一天最值的是慢，不是加点。");
      }
      return finalizeConcreteCityResult({
        status: "ok",
        destination,
        title: `吕梁${appState.days}${riverMode ? "黄河古镇线" : "碛口慢游线"}`,
        profile: riverMode ? "吕梁这次更适合把碛口古镇和黄河视角线排成一条慢线。重点不是点多，而是把古镇、黄河和住宿节奏接顺。" : "吕梁真正值的是碛口古镇慢慢走。先把古镇主线和黄河边生活感看明白，比乱补远点有用得多。",
        routeNodes: ["吕梁", "碛口古镇", "黄河风情"],
        tags: [riverMode ? "黄河视角" : "古镇慢游", "少折返", appState.days],
        fitReason: [riverMode ? "你这次更像黄河视角方向，系统会把古镇和黄河分主次排顺。" : "吕梁更适合把古镇主线看扎实，不建议排成碎片化打卡。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合黄河古镇慢线。`],
        dailyPlan,
        avoid: ["这次不建议同天再硬补多条远线。", "这次不建议把黄河线排成一路赶观景台的玩法。"],
        traffic: [driveFriendly ? "自驾版更适合补一个黄河视角点。" : "非自驾版更适合把重点压回碛口古镇主线。", "古镇线最怕晚出发，真正浪费的是来回折返。"],
        stayTips: [townStay ? "住古镇里或古镇边，第二天清晨再走一段最值。" : "不住古镇时，住离石主商圈或返程顺路位置更稳。", "别把自己住到第二天还得大折返。"],
        mealAdvice: ["先保热饭，不要把一天都吃成零散小吃。", "古镇顺路馆子比为了网红店来回绕更实用。"],
        weather: ["黄河线早晚风感明显。", "坏天气时先保古镇主线。"],
        clothing: ["外套和舒服鞋都要带。", "黄河边风大时，保暖比拍照更重要。"],
        spotGuides: ["碛口古镇重点是码头、老街和黄河边的整体节奏。", "黄河视角线只保一个最值方向。"],
        localWarnings: ["吕梁最怕赶。", "这条线最容易出问题的不是景点，而是折返和出发太晚。"],
        adjustButtons: ["我不想走太远", "今天下雨了", "想改成黄河线", "只保古镇版"]
      });
    },
    "朔州": () => {
      const towerOnlyMode = !driveFriendly || transitMode || easyMode;
      const dailyPlan = [];
      dailyPlan.push(createDayPlan({
        day: longStay ? "Day1" : "推荐",
        title: towerOnlyMode ? "应县木塔主线｜先把朔州核心看明白" : "应县木塔 + 广武长城｜木塔边塞主线",
        keyword: towerOnlyMode ? "非自驾或省力版，先保木塔最值" : "朔州最值的是木塔和边塞感，但不能乱混",
        commute: towerOnlyMode ? "非自驾版更适合只保木塔和一个顺路补点" : "自驾或包车更顺",
        intensity: easyMode ? "低" : "中",
        budget: towerOnlyMode ? "朔州短线的钱更该花在顺路交通上，不靠乱加点堆价值。" : "朔州线更适合把钱花在更顺的转场上。",
        morning: "上午先去应县木塔，先把最核心的地标看明白。",
        lunch: "中午顺路热饭即可。",
        afternoon: towerOnlyMode ? "下午只补一个顺路的朔州古城 / 崇福寺 / 市区内容，不再拉边塞远线。" : "下午去广武长城或边塞方向，只保一条顺路线。",
        evening: "晚上按返程或住处节奏收尾。",
        stay: towerOnlyMode ? "住朔州主商圈或返程顺路区域最稳，不建议为了边塞线住太偏。" : "住主商圈或第二天出发更顺的区域最稳。",
        food: "去哪里吃：朔州主商圈、应县返城顺路馆子。吃什么：热汤面、羊杂、家常热菜。怎么点：先保热饭，不要空着肚子赶边塞线。",
        wear: "防风外套和舒服鞋都要带。",
        booking: "边塞线更要早点出发。",
        why: towerOnlyMode ? "朔州真正值的是先把应县木塔看扎实。非自驾、带长辈或时间不宽时，边塞远线通常会把整天拖散。" : "朔州最值的是应县木塔 + 边塞感，但一定要把木塔和边塞分主次，不建议乱加外围点。",
        coreStops: towerOnlyMode ? "应县木塔今天是绝对主角，下午只做一个顺路补点。" : "应县木塔今天是绝对主角，边塞方向只补一条顺路线。",
        photoTip: "木塔和边塞更适合早晚柔光。",
        skipTip: "可以果断放弃：同天再硬补多个边塞远点。",
        peopleNote: easyMode ? "带长辈或孩子时，朔州更适合木塔主线 + 一个顺路补点。" : "朔州线关键在顺路，不在数量。",
        reminder: "边塞线风感更强；非自驾版别低估往返时间。",
        badWeather: "坏天气时把重点压回应县木塔主线。",
        localTip: "朔州最稳的排法，就是先保应县木塔，再看体力和交通决定要不要补边塞。"
      }));
      if (longStay) {
        dailyPlan.push(createDayPlan({
          day: "Day2",
          title: towerOnlyMode ? "朔州古城 / 崇福寺 轻补日" : "广武长城 / 边塞感收尾日",
          keyword: towerOnlyMode ? "第二天只保一个市区或顺路补点" : "边塞线第二天也只保一条主线",
          commute: towerOnlyMode ? "市区顺路打车即可" : "自驾或包车更顺",
          intensity: "低",
          budget: "今天以顺路收尾为主。",
          morning: towerOnlyMode ? "上午只保朔州古城或崇福寺一个主点，不重开大转场。" : "上午去广武长城或边塞主线，把边塞感单独排成半天。",
          lunch: "午饭顺路热饭即可。",
          afternoon: "下午按返程时间收尾，不再补新的远点。",
          evening: "返程。",
          stay: "通常不再换酒店。",
          food: "去哪里吃：返程顺路馆子。吃什么：热面、热菜。怎么点：顺路、热乎最重要。",
          wear: "继续以防风和舒服鞋为主。",
          booking: "边塞线要反推返程时间。",
          why: towerOnlyMode ? "朔州第二天最怕觉得还有空就去边塞，最后整天都耗在路上。" : "边塞线如果不单独成半天，通常会把应县木塔那天也拖坏。",
          coreStops: towerOnlyMode ? "今天只保一个轻补点。" : "今天只保一条边塞主线。",
          photoTip: "边塞更适合上午，市区补点顺手拍就够。",
          skipTip: "可以果断放弃：第二天再硬补第二个边塞远点。",
          peopleNote: "第二天的价值在收口，不在补满。",
          reminder: "别让返程变成最赶的一段。",
          badWeather: "天气不好时直接压缩边塞线。",
          localTip: "会排朔州 2 天线的人，第二天通常都很克制。"
        }));
        appendExtendedDays(dailyPlan, "朔州", "朔州古城或崇福寺", "朔州主商圈", "朔州多住一天也不该乱开边塞远线。");
      }
      return finalizeConcreteCityResult({
        status: "ok",
        destination,
        title: `朔州${appState.days}${towerOnlyMode ? "应县木塔主线" : "木塔边塞线"}`,
        profile: towerOnlyMode ? "朔州这次更适合围绕应县木塔做一条省力主线。先把木塔看明白，再补一个顺路轻量点，会比硬拉边塞远线更落地。" : "朔州最适合围绕应县木塔和边塞主线来排，但边塞线一定要和木塔分主次，不建议一天里乱拉很多外围远点。",
        routeNodes: towerOnlyMode ? ["朔州", "应县木塔", "朔州古城"] : ["朔州", "应县木塔", "广武长城"],
        tags: [towerOnlyMode ? "省力版" : "边塞", "木塔", appState.days],
        fitReason: [towerOnlyMode ? "你这次更适合先把应县木塔看扎实，远线主动收掉会更顺。" : "朔州最值的是应县木塔 + 一条边塞感主线。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合木塔优先、远线克制。`],
        dailyPlan,
        avoid: ["这次不建议同天再硬补多个边塞远点。", towerOnlyMode ? "这次不建议为了凑完整度硬拉广武长城。" : "这次不建议木塔、广武和更多边塞点同天全塞。"].filter(Boolean),
        traffic: [towerOnlyMode ? "非自驾或带长辈时，更适合把重点压回应县木塔主线。" : "应县木塔 + 广武更适合自驾或包车。", "朔州最怕低估往返时间，真正累人的通常是路。"],
        stayTips: [towerOnlyMode ? "住朔州主商圈或返程顺路区域最稳。" : "住主商圈或第二天出发顺的区域最稳。", "边塞线不值得为了靠近某个远点把自己住得太偏。"],
        mealAdvice: ["边塞线更适合先保一顿热饭。", "应县木塔看完后，先补热菜和热汤面再走下一段会舒服很多。"],
        weather: ["边塞线风感强。", "坏天气版更适合只保木塔主线。"],
        clothing: ["防风外套和舒服鞋都要带。", "边塞线别穿轻薄拍照鞋。"],
        spotGuides: ["应县木塔就是朔州主线核心。", "边塞方向只保一条顺路线。"],
        localWarnings: ["朔州最怕把边塞线排碎。", "短线最容易出问题的地方，是木塔看完后又临时加远线。"],
        adjustButtons: ["我不想走太远", "今天下雨了", "想改成边塞线", "只保木塔版"]
      });
    },
    "阳泉": () => {
      const passMode = !driveFriendly || transitMode || easyMode;
      const dailyPlan = [];
      dailyPlan.push(createDayPlan({
        day: longStay ? "Day1" : "推荐",
        title: passMode ? "娘子关主线｜把最值的轻周边看明白" : "娘子关 + 藏山｜阳泉轻周边线",
        keyword: passMode ? "阳泉短线最值的是先保娘子关" : "阳泉更适合轻周边，但要分主次",
        commute: driveFriendly ? "自驾更省心，双点版更成立" : "非自驾更适合只保娘子关主线",
        intensity: easyMode ? "低" : "中低",
        budget: passMode ? "阳泉短线更适合轻量安排，不靠加点位提高价值。" : "双点版的钱更应该花在更顺的转场上。",
        morning: "上午先去娘子关，先把最有代表性的关隘主线看明白。",
        lunch: "中午顺路吃热饭，不拖太晚。",
        afternoon: passMode ? "下午继续娘子关主线慢走，或者只补一个顺路轻量点，不再拉第二条大线。" : "下午去藏山或只保一个顺路补点，不再拉第三条线。",
        evening: "晚上按返程或住处节奏收尾。",
        stay: passMode ? "住主商圈或返程顺路区域最稳，不建议为了轻周边线住太偏。" : "住主商圈或顺路区域最稳。",
        food: "去哪里吃：娘子关返城顺路馆子或主商圈。吃什么：热汤面、家常热菜、顺路小馆。怎么点：以稳妥热食为主。",
        wear: "舒服鞋 + 一件外套最实用。",
        booking: "短途周边线也别拖到太晚出发。",
        why: passMode ? "阳泉真正有用的排法，是先把娘子关主线看明白。非自驾、带长辈或时间短时，硬加藏山通常只会把节奏拖散。" : "阳泉真正适合的是轻周边，但娘子关和藏山也要分主次，不能排成赶场。",
        coreStops: passMode ? "娘子关今天是唯一主角，下午只做顺路补充。" : "娘子关今天是主线核心，藏山只是顺路补充。",
        photoTip: "关隘和山体更适合早晚光线。",
        skipTip: "可以果断放弃：同天再硬补更多周边小点。",
        peopleNote: easyMode ? "带长辈或孩子时，阳泉更适合只保娘子关主线。" : "阳泉线最重要的是轻和顺路。",
        reminder: "短途线最怕自己贪多，结果看起来轻松实际很散。",
        badWeather: "天气不好时，把重点压回娘子关一个主点就够。",
        localTip: "阳泉最舒服的玩法就是娘子关主线 + 一个顺路补点。"
      }));
      if (longStay) {
        dailyPlan.push(createDayPlan({
          day: "Day2",
          title: passMode ? "主商圈轻逛 / 顺路返程日" : "藏山 / 市区收尾日",
          keyword: passMode ? "第二天继续轻量，不重开远线" : "第二天只保一个顺路补点",
          commute: "围绕返程顺路安排",
          intensity: "低",
          budget: "今天以收尾为主。",
          morning: passMode ? "上午只补一个顺路市区内容或娘子关没走够的一小段。" : "上午去藏山或一个顺路轻量点，只保一个主角。",
          lunch: "午饭顺路解决。",
          afternoon: "按返程时间收尾。",
          evening: "返程。",
          stay: "通常不再换酒店。",
          food: "去哪里吃：返程顺路馆子。吃什么：热汤面、热菜。怎么点：顺路、热乎最重要。",
          wear: "继续以舒服鞋和外套为主。",
          booking: "返程时间提前反推。",
          why: passMode ? "阳泉第二天最怕觉得还有空就再开一条周边远线，结果整条轻线被拖散。" : "双点版第二天只保一个顺路点，会比到处补更实用。",
          coreStops: "今天只保一个轻补点。",
          photoTip: "顺手拍就够，不值得为照片折返远路。",
          skipTip: "可以果断放弃：第二天再硬补更多周边小点。",
          peopleNote: "第二天的价值在收口，不在补满。",
          reminder: "别让返程变成最赶的一段。",
          badWeather: "天气不好时直接压缩补点。",
          localTip: "会排阳泉 2 天线的人，第二天通常都很轻。"
        }));
        appendExtendedDays(dailyPlan, "阳泉", passMode ? "主商圈再走一段" : "娘子关或藏山轻补", "主商圈", "阳泉多住一天也不该乱开周边远线。");
      }
      return finalizeConcreteCityResult({
        status: "ok",
        destination,
        title: `阳泉${appState.days}${passMode ? "娘子关主线" : "轻周边线"}`,
        profile: passMode ? "阳泉这次更适合围绕娘子关做一条省力主线。先把最有代表性的关隘内容看明白，再补一个顺路轻点，会比硬拉多点更有用。" : "阳泉更适合围绕娘子关和一条轻周边线来排，但轻周边也要分主次，不建议把短线玩成高密度赶场。",
        routeNodes: passMode ? ["阳泉", "娘子关", "主商圈收尾"] : ["阳泉", "娘子关", "藏山"],
        tags: [passMode ? "省力版" : "轻周边", "娘子关", appState.days],
        fitReason: [passMode ? "你这次更适合先保娘子关主线，别把周边点拉得太散。" : "阳泉更适合短途轻周边，但也要控制节奏。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，更适合轻和顺路的安排。`],
        dailyPlan,
        avoid: ["这次不建议同天再补很多零碎周边点。", passMode ? "这次不建议为了凑完整度硬塞藏山。" : "这次不建议娘子关、藏山之外再补第三条周边线。"].filter(Boolean),
        traffic: [passMode ? "非自驾或省力版更适合把重点压回娘子关主线。" : "轻周边双点版更适合自驾或顺路打车。", "阳泉短线真正怕的不是点少，而是自己把路线玩散。"],
        stayTips: ["住主商圈或顺路区域最稳。", "轻周边线不值得为了某个点把自己住到太偏。"],
        mealAdvice: ["阳泉短线更适合一顿景区顺路简餐 + 一顿返城正餐。", "不要两顿都压在景区里。"],
        weather: ["山体和关隘版更要注意风感。", "天气不好时更适合只保娘子关主线。"],
        clothing: ["舒服鞋 + 外套最实用。", "雨天和大风天更要避免穿滑底鞋。"],
        spotGuides: ["娘子关就是阳泉短线的主角。", "藏山更适合当第二天或双点版补充，不适合硬塞。"],
        localWarnings: ["阳泉最怕短线贪多。", "轻周边最常见的问题不是景点不够，而是自己临时补点太多。"],
        adjustButtons: ["我不想走太远", "今天下雨了", "想改成山景版", "只保娘子关版"]
      });
    }
  };

  return builders[destination] ? builders[destination]() : null;
}

function buildCityResult() {
  const concreteCityResult = buildConcreteCityResult(appState.destination);
  if (concreteCityResult) return concreteCityResult;

  const genericTitle = ["2天1晚", "3天2晚", "4天3晚"].includes(appState.days)
    ? `${appState.destination}${appState.days}定制攻略`
    : `${appState.destination}${appState.days}轻量攻略`;

  return finalizeConcreteCityResult({
    status: "ok",
    destination: appState.destination,
    title: genericTitle,
    profile: `${appState.destination} 这次先按“少折返、先主线、再补顺路内容”的原则来排。先保一个最有代表性的主点，再决定要不要补第二个顺路点。`,
    routeNodes: [appState.destination],
    tags: ["城市定制", appState.days],
    fitReason: ["当前城市会优先按轻量、顺路、好执行来排。", `${appState.peopleType} + ${appState.interests.join("、")} 这组条件，会优先压缩折返和无效转场。`],
    dailyPlan: [
      createDayPlan({
        day: ["2天1晚", "3天2晚", "4天3晚"].includes(appState.days) ? "Day1" : "推荐",
        title: `${appState.destination}｜代表性主线 + 稳妥晚饭`,
        keyword: "先保主线，再决定要不要补第二点",
        commute: "城市内以步行 + 打车为主，少折返。",
        intensity: "中低",
        budget: "钱优先花在顺路交通和一顿热饭上。",
        morning: `上午先去 ${appState.destination} 最有代表性的主线内容，不一上来就乱补外围点。`,
        lunch: "中午先保一顿热饭，不把主餐让给零散小吃。",
        afternoon: getCityContext().rainyMode ? "下午改室内或主商圈内容，坏天气不硬撑户外长线。" : "下午只补一个顺路轻点，不再拉远。",
        evening: "晚上在主商圈或老城顺路收尾，别再折返。",
        stay: "住主商圈、老城或第二天出发顺的区域最省心。",
        food: "去哪里吃：主商圈或老城顺路馆子。吃什么：热汤面、家常热菜、当地小吃搭配。怎么点：一顿热饭 + 一样地方特色。",
        wear: "舒服鞋 + 一件能增减的外套最实用。",
        booking: "出发前先看开放时间，别压到闭馆边上。",
        why: "城市线最怕的是看起来点不远，结果自己把路线排散。",
        coreStops: "先把主线看明白，再决定要不要补点。",
        photoTip: "顺手拍就够，别为了照片绕远。",
        skipTip: "可以果断放弃：同天再拉第二条远线。",
        peopleNote: "这类城市短线最重要的是顺，不是满。",
        reminder: "带行李或中转时，更要主动减内容。",
        badWeather: "天气不好就压回室内或主商圈。",
        localTip: "真正好用的城市线，一定先保主线，再补顺路。"
      })
    ],
    avoid: ["这次不建议同天再拉很多外围远点。"],
    traffic: ["城市线最怕来回折返。"],
    stayTips: ["住主商圈或交通方便的区域，比住最便宜更重要。"],
    mealAdvice: ["先保一顿正餐，再补小吃。"],
    weather: ["按当季带外套和舒服好走的鞋。"],
    clothing: ["城市线也别穿纯拍照鞋。"],
    spotGuides: ["先看代表性内容，再考虑小众补充。"],
    localWarnings: ["城市线最怕看起来轻松，结果自己临时加太多不顺路的点。"],
    adjustButtons: ["我不想走太远", "今天下雨了", "我想多吃一点", "只保轻松版"]
  });
}

function evaluatePlan() {
  if (!appState.destination) {
    return createRejectedResult(
      "请先选择目的地",
      "你点的是“玩一个城市”入口，这一步最重要的是先把城市选出来。先选目的地，后面的天数、人群和攻略才能真正对上。",
      ["先选择一个城市", "或者改成山西全省玩法"]
    );
  }

  if (appState.destination === "山西全省" && ["半天", "1天"].includes(appState.days)) {
    return createRejectedResult(
      "这次不建议按山西全省来排",
      "半天或 1 天更适合做单城市玩法。按全省来排，只会让你一直在转场，真正游玩的时间很少。",
      ["改成太原半日游", "改成大同1日游", "改成平遥1日游"]
    );
  }

  return appState.destination === "山西全省" ? buildProvinceResult() : buildCityResult();
}

function getDestinationHero(destination) {
  const map = {
    "山西全省": "./hero-shanxi-fullbleed.png",
    "太原": "./banner-taiyuan.png",
    "大同": "./banner-datong.png",
    "阳泉": "./banner-yangquan.png",
    "长治": "./banner-changzhi.png",
    "晋城": "./banner-jincheng.png",
    "朔州": "./banner-shuozhou.png",
    "晋中": "./banner-jinzhong.png",
    "运城": "./banner-yuncheng.png",
    "忻州": "./banner-xinzhou.png",
    "临汾": "./banner-linfen.png",
    "吕梁": "./banner-lvliang.png"
  };
  return map[destination] || "./hero-shanxi-fullbleed.png";
}

function getDestinationHero(destination) {
  const map = {
    "\u5c71\u897f\u5168\u7701": "./hero-shanxi-fullbleed.png",
    "\u592a\u539f": "./banner-taiyuan.png",
    "\u5927\u540c": "./banner-datong.png",
    "\u9633\u6cc9": "./banner-yangquan.png",
    "\u957f\u6cbb": "./banner-changzhi.png",
    "\u664b\u57ce": "./banner-jincheng.png",
    "\u6714\u5dde": "./banner-shuozhou.png",
    "\u664b\u4e2d": "./banner-jinzhong.png",
    "\u8fd0\u57ce": "./banner-yuncheng.png",
    "\u5ffb\u5dde": "./banner-xinzhou.png",
    "\u4e34\u6c7e": "./banner-linfen.png",
    "\u5415\u6881": "./banner-lvliang.png",
    "灞辫タ鍏ㄧ渷": "./hero-shanxi-fullbleed.png",
    "澶師": "./banner-taiyuan.png",
    "澶у悓": "./banner-datong.png",
    "闃虫硥": "./banner-yangquan.png",
    "闀挎不": "./banner-changzhi.png",
    "鏅嬪煄": "./banner-jincheng.png",
    "鏈斿窞": "./banner-shuozhou.png",
    "鏅嬩腑": "./banner-jinzhong.png",
    "杩愬煄": "./banner-yuncheng.png",
    "蹇诲窞": "./banner-xinzhou.png",
    "涓存本": "./banner-linfen.png",
    "鍚曟": "./banner-lvliang.png"
  };
  return map[destination] || "./hero-shanxi-fullbleed.png";
}

function buildResultHtml(result) {
  const safeList = (list) => list.length ? list.map((item) => `<div>${item}</div>`).join("") : `<div>当前这块没有额外补充。</div>`;
  const dailyHtml = result.dailyPlan.map((item) => `
    <article class="daily-item detailed-day">
      <div class="day-row">
        <span class="day-badge">${item.day}</span>
        <div class="day-title">${item.title}</div>
        <div class="day-scene" style="background-image:url('${getSceneArt(item.title, result.routeNodes || [], true)}')"></div>
      </div>
      <p class="result-note day-keyword">今日关键词：${item.keyword}</p>
      <div class="detail-grid">
        <div><strong>上午：</strong>${item.morning}</div>
        <div><strong>中午：</strong>${item.lunch}</div>
        <div><strong>下午：</strong>${item.afternoon}</div>
        <div><strong>晚上：</strong>${item.evening}</div>
      </div>
      <div class="module-list compact-list">
        <div><strong>今日交通：</strong>${item.commute}</div>
        <div><strong>今日强度：</strong>${item.intensity}</div>
        <div><strong>今日预算：</strong>${item.budget}</div>
        <div><strong>住哪里最省心：</strong>${item.stay}</div>
        <div><strong>吃什么、去哪里吃：</strong>${stripLeadLabel(item.food, ["吃什么、去哪里吃", "吃什么"])}</div>
        <div><strong>穿什么：</strong>${stripLeadLabel(item.wear, ["穿什么"])}</div>
        <div><strong>预约提醒：</strong>${stripLeadLabel(item.booking, ["预约提醒"])}</div>
        <div><strong>为什么这么排：</strong>${stripLeadLabel(item.why, ["为什么这么排", "为什么这样排"])}</div>
        <div><strong>景区内部重点：</strong>${stripLeadLabel(item.coreStops, ["景区内部重点"])}</div>
        <div><strong>什么时候拍更好：</strong>${stripLeadLabel(item.photoTip, ["什么时候拍更好"])}</div>
        <div><strong>哪些可以果断放弃：</strong>${stripLeadLabel(item.skipTip, ["哪些可以果断放弃", "哪些可以放弃"])}</div>
        <div><strong>这类人群特别注意：</strong>${stripLeadLabel(item.peopleNote, ["这类人群特别注意"])}</div>
        <div><strong>注意什么：</strong>${stripLeadLabel(item.reminder, ["注意什么"])}</div>
        <div><strong>坏天气替代：</strong>${stripLeadLabel(item.badWeather, ["坏天气替代"])}</div>
        <div><strong>更像当地人的排法：</strong>${stripLeadLabel(item.localTip, ["更像当地人的排法", "当地人会怎么排"])}</div>
      </div>
    </article>
  `).join("");

  return `
    <section class="result-cover">
      <div class="cover-scene">
        <img src="${getDestinationHero(result.destination || appState.destination)}" alt="${result.destination || appState.destination}地标横图" />
      </div>
      ${buildCoverTitleHtml(result.title)}
      <div class="tags">${result.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      <p style="line-height:1.75;">${result.profile}</p>
      ${result.routeNodes.length ? `<div class="route-brief">${result.routeNodes.map((node) => `<span>${node}</span>`).join('<b>→</b>')}</div>` : ""}
    </section>

    <section class="module-card info-card">
      <h3>你的旅行画像</h3>
      <div class="module-list">${safeList(result.fitReason)}</div>
    </section>

    <section class="module-card">
      <h3>路线合理性判断</h3>
      <div class="module-list">${safeList(result.feasibility)}</div>
    </section>

    ${dailyHtml || `
      <section class="module-card warning-card">
        <h3>先调整再生成</h3>
        <div class="module-list">${safeList(result.traffic)}</div>
      </section>
    `}

    <section class="module-card warning-card">
      <h3>本次不建议安排</h3>
      <div class="module-list">${safeList(result.avoid)}</div>
    </section>

    <section class="module-card">
      <h3>交通与衔接</h3>
      <div class="module-list">${safeList(result.traffic)}</div>
    </section>

    <section class="module-card">
      <h3>住哪里最省心</h3>
      <div class="module-list">${safeList(result.stayTips)}</div>
    </section>

    <section class="module-card">
      <h3>吃什么更像当地人</h3>
      <div class="module-list">${safeList(result.mealAdvice)}</div>
    </section>

    <section class="module-card weather-card">
      <h3>天气与穿衣</h3>
      <div class="module-list">${safeList([...result.weather, ...result.clothing])}</div>
    </section>

    <section class="module-card">
      <h3>景点看点导览</h3>
      <div class="module-list">${safeList(result.spotGuides)}</div>
    </section>

    <section class="module-card">
      <h3>预算提醒</h3>
      <div class="module-list">${safeList(result.budget)}</div>
    </section>

    <section class="module-card warning-card">
      <h3>避坑提醒</h3>
      <div class="module-list">${safeList(result.localWarnings)}</div>
    </section>

    <section class="module-card">
      <h3>临时调整入口</h3>
      <p class="result-note">点一下会按新条件重新生成，不只是弹提示。</p>
      <div class="adjust-grid">${result.adjustButtons.map((item) => `<button class="option-btn adjust-btn">${item}</button>`).join("")}</div>
    </section>
  `;
}

function renderResult(result) {
  const container = document.getElementById("resultContainer");
  if (!container) return;
  container.innerHTML = buildResultHtml(result);
  appState.lastResult = {
    ...result,
    shareText: buildShareText(result)
  };
  bindResultActions();
}

function addInterestPreference(value) {
  if (!value || appState.interests.includes(value)) return;
  const max = formConfig.find((item) => item.key === "interests")?.max || 4;
  const next = [...appState.interests];
  if (next.length >= max) {
    const replaceIndex = next.findIndex((item) => ["第一次来", "拍照打卡", "轻松慢游"].includes(item));
    next.splice(replaceIndex >= 0 ? replaceIndex : 0, 1);
  }
  next.push(value);
  appState.interests = uniqueList(next).slice(0, max);
}

function removeInterestPreference(value) {
  appState.interests = appState.interests.filter((item) => item !== value);
}

function setDaysIfLonger(targetDay) {
  const order = ["半天", "1天", "2天1晚", "3天2晚", "4天3晚", "5天4晚", "6天5晚", "7天以上"];
  const currentIndex = order.indexOf(appState.days);
  const targetIndex = order.indexOf(targetDay);
  if (currentIndex === -1 || targetIndex === -1) return;
  if (currentIndex > targetIndex) {
    appState.days = targetDay;
  }
}

function addOneTravelDay() {
  const order = ["半天", "1天", "2天1晚", "3天2晚", "4天3晚", "5天4晚", "6天5晚", "7天以上"];
  const currentIndex = order.indexOf(appState.days);
  if (currentIndex >= 0 && currentIndex < order.length - 1) {
    appState.days = order[currentIndex + 1];
  }
}

function applyResultAdjustment(label) {
  const action = (label || "").trim();
  if (!action) return;

  let toastText = `已按“${action}”重新生成`;

  if (action.includes("单城市")) {
    appState.destination = "太原";
    appState.days = "1天";
    appState.currentStatus = "只是中转，不想走太远";
    addInterestPreference("轻松慢游");
    toastText = "已改成太原单城市省力版";
  }

  if (action.includes("不想走太远") || action.includes("只保")) {
    appState.currentStatus = "只是中转，不想走太远";
    addInterestPreference("轻松慢游");
    if (appState.destination === "山西全省") {
      appState.days = "3天2晚";
    } else if (action.includes("半天")) {
      appState.days = "半天";
    } else {
      setDaysIfLonger("1天");
    }
    toastText = `已收成更省力的${appState.destination === "山西全省" ? "短线" : "本地线"}`;
  }

  if (action.includes("雨")) {
    appState.currentStatus = "天气不好想换路线";
    addInterestPreference("轻松慢游");
    toastText = "已切到坏天气稳妥版";
  }

  if (action.includes("太累") || action.includes("父母")) {
    appState.peopleType = "父母长辈";
    appState.currentStatus = "带老人孩子不想太累";
    addInterestPreference("轻松慢游");
    toastText = "已切到长辈友好的轻松版";
  }

  if (action.includes("多吃")) {
    addInterestPreference("面食美食");
    toastText = "已加强吃饭和逛吃建议";
  }

  if (action.includes("多留")) {
    appState.currentStatus = "临时想多待一天";
    addOneTravelDay();
    toastText = "已加一天并重新排得更松";
  }

  if (action.includes("古建") || action.includes("古堡") || action.includes("文化线")) {
    addInterestPreference("古建寺庙");
    if (action.includes("文化线")) {
      removeInterestPreference("黄河风光");
    }
    toastText = "已切到古建文化优先版";
  }

  if (action.includes("山水") || action.includes("山景")) {
    addInterestPreference("太行山水");
    if (!["自驾", "包车"].includes(appState.transport)) {
      appState.transport = "包车";
    }
    toastText = "已切到山水线，并按包车/自驾思路重排";
  }

  if (action.includes("黄河")) {
    addInterestPreference("黄河风光");
    if (!["自驾", "包车"].includes(appState.transport)) {
      appState.transport = "包车";
    }
    toastText = "已切到黄河风光线";
  }

  if (action.includes("盐湖")) {
    addInterestPreference("拍照打卡");
    toastText = "已加强盐湖和拍照版";
  }

  if (action.includes("礼佛")) {
    addInterestPreference("五台山礼佛");
    setDaysIfLonger("2天1晚");
    toastText = "已切到礼佛慢游版";
  }

  renderForm();
  renderResult(evaluatePlan());
  switchScreen("result");
  showToast(toastText);
}

function buildShareText(result) {
  const daysText = result.dailyPlan.map((item) => [
    `${item.day}｜${item.title}`,
    `上午：${item.morning}`,
    `中午：${item.lunch}`,
    `下午：${item.afternoon}`,
    `晚上：${item.evening}`,
    `吃什么：${stripLeadLabel(item.food, ["吃什么、去哪里吃", "吃什么"])}`,
    `穿什么：${stripLeadLabel(item.wear, ["穿什么"])}`,
    `预约提醒：${stripLeadLabel(item.booking, ["预约提醒"])}`,
    `为什么这么排：${stripLeadLabel(item.why, ["为什么这么排", "为什么这样排"])}`
  ].join("\n")).join("\n\n");

  return [
    result.title,
    "",
    `你的旅行画像：${result.profile}`,
    "",
    "为什么这样排：",
    ...result.fitReason,
    "",
    daysText,
    "",
    "本次不建议安排：",
    ...result.avoid,
    "",
    "住哪里最省心：",
    ...result.stayTips,
    "",
    "吃什么更像当地人：",
    ...result.mealAdvice,
    "",
    "天气与穿衣：",
    ...result.weather,
    ...result.clothing,
    "",
    "避坑提醒：",
    ...result.localWarnings
  ].join("\n");
}

function buildCoverTitleHtml(title) {
  const safeTitle = String(title || "");
  const parts = safeTitle.split(/\s*\u00B7\s*/);
  const main = parts.shift() || safeTitle;
  const suffix = parts.length ? parts.join(" · ") : "";

  return `
    <div class="cover-title-wrap">
      <h1 class="cover-title-main">${main}</h1>
      ${suffix ? `<div class="cover-title-sub">${suffix}</div>` : ""}
    </div>
  `;
}

async function copyResult() {
  if (!appState.lastResult) {
    showToast("请先生成攻略");
    return;
  }
  try {
    await navigator.clipboard.writeText(appState.lastResult.shareText);
    showToast("攻略已复制");
  } catch {
    showToast("复制失败，请手动复制");
  }
}

function buildLongCardHtml(result) {
  return `
    <section class="result-cover">
      <div class="cover-scene">
        <img src="${getDestinationHero(result.destination || appState.destination)}" alt="${result.destination || appState.destination}地标横图" />
      </div>
      ${buildCoverTitleHtml(result.title)}
      <div class="tags">${result.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      <p style="line-height:1.75;">${result.profile}</p>
    </section>
    <section class="module-card info-card">
      <h3>为什么这样排</h3>
      <div class="module-list">${result.fitReason.map((item) => `<div>${item}</div>`).join("")}</div>
    </section>
    ${result.dailyPlan.map((item) => `
      <section class="daily-item">
        <div class="day-row">
          <span class="day-badge">${item.day}</span>
          <div class="day-title">${item.title}</div>
        </div>
        <div class="module-list compact-list">
          <div><strong>上午：</strong>${item.morning}</div>
          <div><strong>中午：</strong>${item.lunch}</div>
          <div><strong>下午：</strong>${item.afternoon}</div>
          <div><strong>晚上：</strong>${item.evening}</div>
          <div><strong>吃什么：</strong>${stripLeadLabel(item.food, ["吃什么、去哪里吃", "吃什么"])}</div>
          <div><strong>穿什么：</strong>${stripLeadLabel(item.wear, ["穿什么"])}</div>
          <div><strong>注意什么：</strong>${stripLeadLabel(item.reminder, ["注意什么"])}</div>
        </div>
      </section>
    `).join("")}
    <section class="module-card warning-card">
      <h3>本次不建议安排</h3>
      <div class="module-list">${result.avoid.map((item) => `<div>${item}</div>`).join("")}</div>
    </section>
    <section class="module-card">
      <h3>住宿与吃饭</h3>
      <div class="module-list">
        ${result.stayTips.map((item) => `<div>${item}</div>`).join("")}
        ${result.mealAdvice.map((item) => `<div>${item}</div>`).join("")}
      </div>
    </section>
  `;
}

async function downloadLongImage() {
  if (!appState.lastResult) {
    showToast("请先生成攻略");
    return;
  }

  const template = document.getElementById("longImageTemplate");
  const fragment = template.content.cloneNode(true);
  const card = fragment.querySelector("#longImageCard");
  card.innerHTML = buildLongCardHtml(appState.lastResult);

  const wrapper = document.createElement("div");
  wrapper.style.position = "fixed";
  wrapper.style.left = "-99999px";
  wrapper.appendChild(card);
  document.body.appendChild(wrapper);

  const css = Array.from(document.styleSheets)
    .map((sheet) => {
      try {
        return Array.from(sheet.cssRules).map((rule) => rule.cssText).join("\n");
      } catch {
        return "";
      }
    })
    .join("\n");

  const { width, height } = card.getBoundingClientRect();
  const serialized = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <foreignObject width="100%" height="100%">
        <div xmlns="http://www.w3.org/1999/xhtml">
          <style>${css}</style>
          ${card.outerHTML}
        </div>
      </foreignObject>
    </svg>
  `;

  const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const img = new Image();

  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = width * 2;
    canvas.height = height * 2;
    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);
    ctx.drawImage(img, 0, 0);

    const link = document.createElement("a");
    link.download = `${appState.lastResult.title}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();

    URL.revokeObjectURL(url);
    document.body.removeChild(wrapper);
    showToast("长图已开始下载");
  };

  img.onerror = () => {
    URL.revokeObjectURL(url);
    document.body.removeChild(wrapper);
    showToast("长图生成失败，请先复制攻略");
  };

  img.src = url;
}

async function copyResultSafe() {
  if (!appState.lastResult) {
    showToast("请先生成攻略");
    return;
  }

  try {
    await navigator.clipboard.writeText(appState.lastResult.shareText);
    showToast("攻略已复制");
    return;
  } catch {}

  try {
    const textarea = document.createElement("textarea");
    textarea.value = appState.lastResult.shareText;
    textarea.setAttribute("readonly", "true");
    textarea.style.position = "fixed";
    textarea.style.left = "-99999px";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    document.execCommand("copy");
    document.body.removeChild(textarea);
    showToast("攻略已复制");
  } catch {
    showToast("复制失败，请手动复制");
  }
}

async function inlineExportImages(root) {
  const images = Array.from(root.querySelectorAll("img"));
  await Promise.all(images.map((img) => new Promise((resolve) => {
    const source = img.getAttribute("src");
    if (!source || source.startsWith("data:")) {
      resolve();
      return;
    }

    const loader = new Image();
    loader.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = loader.naturalWidth || loader.width;
        canvas.height = loader.naturalHeight || loader.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(loader, 0, 0);
        img.setAttribute("src", canvas.toDataURL("image/png"));
      } catch {}
      resolve();
    };
    loader.onerror = () => resolve();
    loader.src = source;
  })));
}

function downloadBlobFile(blob, filename) {
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
}

function buildLongImageSvg(card, cssText) {
  const width = Math.max(Math.ceil(card.scrollWidth || card.getBoundingClientRect().width || 390), 390);
  const height = Math.max(Math.ceil(card.scrollHeight || card.getBoundingClientRect().height || 820), 820);
  const serialized = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
        <foreignObject width="100%" height="100%">
          <div xmlns="http://www.w3.org/1999/xhtml" style="width:${width}px;height:${height}px;">
            <style>${cssText}</style>
            ${card.outerHTML}
          </div>
        </foreignObject>
      </svg>
    `;

  return { width, height, serialized };
}

function openLongImagePreview(cardHtml, title) {
  const css = Array.from(document.styleSheets)
    .map((sheet) => {
      try {
        return Array.from(sheet.cssRules).map((rule) => rule.cssText).join("\n");
      } catch {
        return "";
      }
    })
    .join("\n");

  const preview = window.open("", "_blank");
  if (!preview) return false;

  preview.document.open();
  preview.document.write(`
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${title}</title>
      <style>
        body {
          margin: 0;
          padding: 24px 16px 48px;
          background: #f8efe2;
          font-family: "Noto Sans SC", sans-serif;
        }
        .preview-tip {
          max-width: 760px;
          margin: 0 auto 16px;
          padding: 12px 14px;
          border-radius: 16px;
          background: rgba(255,255,255,0.9);
          color: #6a4a31;
          line-height: 1.7;
          box-shadow: 0 12px 28px rgba(155, 109, 54, 0.08);
        }
        .preview-wrap {
          max-width: 760px;
          margin: 0 auto;
        }
        ${css}
      </style>
    </head>
    <body>
      <div class="preview-tip">长图已切换到预览模式。你可以直接截图保存，或在新页面里另存。</div>
      <div class="preview-wrap">${cardHtml}</div>
    </body>
    </html>
  `);
  preview.document.close();
  return true;
}

async function downloadLongImageSafe() {
  if (!appState.lastResult) {
    showToast("\u8bf7\u5148\u751f\u6210\u653b\u7565");
    return;
  }

  showToast("\u6b63\u5728\u751f\u6210\u957f\u56fe...");

  try {
    const template = document.getElementById("longImageTemplate");
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector("#longImageCard");
    card.innerHTML = buildLongCardHtml(appState.lastResult);

    const wrapper = document.createElement("div");
    wrapper.style.position = "fixed";
    wrapper.style.left = "-99999px";
    wrapper.appendChild(card);
    document.body.appendChild(wrapper);

    await inlineExportImages(card);

    const css = Array.from(document.styleSheets)
      .map((sheet) => {
        try {
          return Array.from(sheet.cssRules).map((rule) => rule.cssText).join("\n");
        } catch {
          return "";
        }
      })
      .join("\n");

    const { width, height, serialized } = buildLongImageSvg(card, css);
    const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    let settled = false;

    const cleanup = () => {
      URL.revokeObjectURL(url);
      if (wrapper.parentNode) {
        document.body.removeChild(wrapper);
      }
    };

    const fallbackToSvg = () => {
      if (settled) return;
      settled = true;
      downloadBlobFile(blob, `${appState.lastResult.title}.svg`);
      cleanup();
      showToast("\u5df2\u6539\u4e3a SVG \u957f\u56fe\u4e0b\u8f7d");
    };

    const previewFallback = () => {
      if (settled) return;
      settled = true;
      const opened = openLongImagePreview(card.outerHTML, appState.lastResult.title);
      cleanup();
      if (opened) {
        showToast("\u5df2\u6253\u5f00\u957f\u56fe\u9884\u89c8");
      } else {
        downloadBlobFile(blob, `${appState.lastResult.title}.svg`);
        showToast("\u9884\u89c8\u88ab\u62e6\u4f4f\u4e86\uff0c\u5df2\u6539\u4e3a SVG \u4e0b\u8f7d");
      }
    };

    img.onload = () => {
      if (settled) return;
      settled = true;
      const canvas = document.createElement("canvas");
      canvas.width = width * 2;
      canvas.height = height * 2;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        previewFallback();
        return;
      }
      ctx.scale(2, 2);
      ctx.drawImage(img, 0, 0);

      const link = document.createElement("a");
      link.download = `${appState.lastResult.title}.png`;
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      link.remove();

      cleanup();
      showToast("\u957f\u56fe\u5df2\u5f00\u59cb\u4e0b\u8f7d");
    };

    img.onerror = () => {
      fallbackToSvg();
    };

    setTimeout(() => {
      if (!settled) previewFallback();
    }, 2200);

    img.src = url;
  } catch {
    showToast("\u957f\u56fe\u751f\u6210\u5931\u8d25\uff0c\u5df2\u5207\u6362\u5230\u9884\u89c8\u65b9\u6848");
    if (appState.lastResult) {
      openLongImagePreview(buildLongCardHtml(appState.lastResult), appState.lastResult.title);
    }
  }
}

function bindResultActions() {
  const copyBtn = document.getElementById("copyBtn");
  const downloadBtn = document.getElementById("downloadBtn");
  const shareBtn = document.getElementById("shareBtn");

  if (copyBtn) copyBtn.onclick = copyResultSafe;
  if (downloadBtn) downloadBtn.onclick = downloadLongImageSafe;
  if (shareBtn) shareBtn.onclick = copyResultSafe;
}

function bindEvents() {
  document.querySelectorAll("[data-entry]").forEach((btn) => {
    btn.addEventListener("click", () => openEntryFlow(btn.dataset.entry));
  });

  document.querySelectorAll("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => switchScreen(btn.dataset.back));
  });

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.nav === "result" && !appState.lastResult) {
        showToast("请先生成攻略");
        return;
      }
      switchScreen(btn.dataset.nav);
    });
  });

  const generateBtn = document.getElementById("generateBtn");
  if (generateBtn) {
    generateBtn.addEventListener("click", () => {
      const result = evaluatePlan();
      renderResult(result);
      switchScreen("result");
    });
  }

  bindResultActions();

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".adjust-btn");
    if (!button) return;
    applyResultAdjustment(button.textContent);
  });
}

function init() {
  renderQuickRoutes();
  renderForm();
  bindEvents();
}

init();
