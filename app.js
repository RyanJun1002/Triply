const STORAGE_KEY = "triply_state_v4";

const initialState = {
  view: "home",
  mode: "chat",
  locationSharing: true,
  mapLanguage: "ko",
  mapProvider: "google-embed",
  userLocation: null,
  aiStatus: "checking",
  translations: {},
  planMeta: "질문하면 AI가 후보를 보여주고, 선택한 장소를 일정에 바로 추가해요.",
  stats: [
    ["예정된 여행", "3", "2026년", "blue"],
    ["방문한 나라", "12", "평생 기록", "green"],
    ["예약한 금액", "₩980K", "항공 · 숙소", "gold"],
    ["여행 동료", "5", "그룹 멤버", "red"],
  ],
  trips: [
    { city: "도쿄", country: "일본", emoji: "🗼", date: "6월 14일", nights: "3박 4일", bg: "linear-gradient(135deg,#202461,#26306f)", image: "https://images.pexels.com/photos/15123746/pexels-photo-15123746.jpeg?auto=compress&cs=tinysrgb&w=900" },
    { city: "파리", country: "프랑스", emoji: "🗼", date: "8월 2일", nights: "6박 7일", bg: "linear-gradient(135deg,#a1613f,#7d452b)", image: "https://images.pexels.com/photos/15452209/pexels-photo-15452209.jpeg?auto=compress&cs=tinysrgb&w=900" },
    { city: "발리", country: "인도네시아", emoji: "🌴", date: "미정", nights: "계획중", bg: "linear-gradient(135deg,#1e7144,#2a8e62)", image: "https://images.pexels.com/photos/6965514/pexels-photo-6965514.jpeg?auto=compress&cs=tinysrgb&w=900" },
  ],
  hotPlaces: [
    { name: "이치란 라멘", emoji: "🍜", rating: "4.9", loc: "신주쿠", type: "food", time: "13:00", sub: "신주쿠 본점 · 혼밥도 편한 인기 라멘", x: 44, y: 35, image: "https://images.pexels.com/photos/20511109/pexels-photo-20511109.jpeg?auto=compress&cs=tinysrgb&w=700" },
    { name: "메이지 신궁", emoji: "⛩️", rating: "4.8", loc: "하라주쿠", type: "spot", time: "15:30", sub: "무료 입장 · 숲길 산책 코스", x: 66, y: 52, image: "https://images.pexels.com/photos/31148106/pexels-photo-31148106.jpeg?auto=compress&cs=tinysrgb&w=700" },
    { name: "시부야 스카이", emoji: "🌃", rating: "4.8", loc: "시부야", type: "spot", time: "18:30", sub: "야경 명소 · 일몰 시간 추천", x: 36, y: 72, image: "https://images.pexels.com/photos/33116250/pexels-photo-33116250.jpeg?auto=compress&cs=tinysrgb&w=700" },
    { name: "츠키지 시장", emoji: "🍣", rating: "4.7", loc: "긴자", type: "food", time: "09:00", sub: "아침 해산물 맛집 · 현지 분위기", x: 18, y: 24, image: "https://images.pexels.com/photos/12955612/pexels-photo-12955612.jpeg?auto=compress&cs=tinysrgb&w=700" },
  ],
  aiBriefs: [
    { tag: "동선 최적화", title: "15:30 메이지 신궁 뒤 시부야 야경이 가장 자연스러워요.", ask: "오늘 일정 동선 최적화해줘" },
    { tag: "날씨 대체", title: "비가 오면 스카이트리 대신 실내 전망/쇼핑 코스로 바꿀 수 있어요.", ask: "비 오는 날 도쿄 대체 코스 추천해줘" },
    { tag: "그룹 타협", title: "미식 2명, 관광 1명 취향이면 점심은 맛집, 오후는 산책 코스가 좋아요.", ask: "우리 그룹 취향에 맞춰 일정 다시 짜줘" },
  ],
  messages: [
    { role: "ai", text: "안녕하세요. Triply AI예요.\n\n핫플, 맛집, 항공권, 숙소를 물어보면 후보를 보여드리고, 원하는 장소를 선택하면 실제 일정과 지도에 바로 추가해드릴게요." },
  ],
  options: [],
  schedule: [
    { time: "08:30", name: "인천 → 나리타", sub: "OZ102 · 이코노미 · 2시간 30분", type: "flight", emoji: "✈️", x: 12, y: 18 },
    { time: "13:00", name: "이치란 라멘", sub: "★ 4.9 · 신주쿠 · 예약 추천", type: "food", emoji: "🍜", x: 44, y: 35 },
    { time: "15:30", name: "메이지 신궁", sub: "무료 입장 · 하라주쿠 도보 코스", type: "spot", emoji: "⛩️", x: 66, y: 52 },
    { time: "19:00", name: "도쿄 스테이 호텔", sub: "체크인 · 신주쿠역 3분", type: "hotel", emoji: "🏨", x: 18, y: 22 },
  ],
  members: [
    ["지", "김지수", "온라인"],
    ["민", "민준", "온라인"],
    ["현", "현아", "온라인"],
  ],
  votes: [
    { name: "시부야 스카이", emoji: "🌃", type: "spot", count: 3, time: "18:30", sub: "야경 명소 · 일몰 시간 추천", x: 36, y: 72 },
    { name: "츠키지 시장", emoji: "🍣", type: "food", count: 2, time: "09:00", sub: "아침 해산물 맛집", x: 18, y: 24 },
    { name: "도쿄 스카이트리", emoji: "🗼", type: "spot", count: 1, time: "11:00", sub: "전망대 · 예약 추천", x: 72, y: 38 },
  ],
  preferences: { food: 82, spot: 70, rest: 55 },
  budget: [
    ["항공권", "₩380,000"],
    ["숙소", "₩420,000"],
    ["식비", "₩180,000"],
  ],
};

let state = sanitizeState(loadState());
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
let triplyMap;
let triplyMapLayer;
let triplyMarkerLayer;
let triplyAreaLabelLayer;
let googleEmbedFocus = "";

const TOKYO_CENTER = [35.6762, 139.6503];
const MAP_COPY = {
  ko: { panel: "오늘의 동선", schedule: "일정 보기", language: "언어", title: "도쿄 실시간 동선", live: "실시간 지도" },
  en: { panel: "Today's Route", schedule: "Schedule", language: "Language", title: "Tokyo Live Route", live: "Live Map" },
};
const UI_COPY = {
  ko: {
    brandSub: "AI 여행 플래너",
    navHome: "홈",
    navMap: "지도",
    navPlanner: "AI 플래너",
    navGroup: "그룹 관리",
    navProfile: "프로필",
    notify: "🔔 알림",
    newTrip: "+ 새 여행",
    heroKicker: "AI Travel OS",
    heroTitle: "여행 계획, 지도, 그룹 합의를 한 번에.",
    heroBody: "Triply는 한 줄 요청만으로 일정과 동선을 만들고, 친구가 고른 장소까지 바로 지도와 스케줄에 반영해요.",
    heroPrimary: "AI로 일정 만들기",
    heroMap: "지도에서 동선 보기",
    heroAuto: "오늘의 자동 제안",
    heroAutoBody: "비 오는 오후에는 실내 전망대와 긴자 맛집 코스로 바꿀게요.",
    greeting: "안녕하세요, 지수님 👋",
    homeQuestion: "어디로 떠나볼까요?",
    searchPlaceholder: "도시, 나라, 장소 검색...",
    quickAi: "✦ AI 추천",
    quickFlight: "✈ 항공권",
    quickHotel: "▣ 숙소",
    myTrips: "내 여행",
    seeAll: "전체 보기 →",
    hotTitle: "✨ AI 추천 핫 플레이스",
    askAi: "AI에게 물어보기 →",
    plannerKicker: "AI 통합 플래너",
    plannerTitle: "🗼 도쿄 여행",
    plannerMeta: "6월 14일 - 17일 · 3박 4일",
    locationOn: "⌖ 위치 공유 중",
    locationOff: "⌖ 위치 공유 꺼짐",
    modeSchedule: "계획",
    modeBookings: "예약",
    planTitle: "AI 여행 플래너",
    chatPlaceholder: "예: 핫플 추천해줘",
    members: "멤버",
    budget: "예산",
    groupKicker: "Group Sync",
    groupTitle: "여행 그룹",
    groupMeta: "멤버 취향, 투표, 위치 공유를 한 곳에서 관리해요.",
    voteTitle: "장소 투표",
    voteMeta: "가장 많이 선택된 후보는 AI가 일정에 자동 반영할 수 있어요.",
    addCandidate: "후보 추가",
    memberStatus: "멤버 상태",
    profileKicker: "Profile",
    profileName: "김지수",
    profileMeta: "Triply Pro · 미식과 야경을 좋아하는 여행자",
    reset: "데이터 초기화",
    completedTrips: "완료한 여행",
    savedPlaces: "저장한 장소",
    aiSavedTime: "AI 절약 시간",
    preferences: "선호도",
    prefFood: "맛집",
    prefSpot: "관광",
    prefRest: "휴식",
    add: "추가",
    vote: "표",
    addToSchedule: "일정 추가",
    bookingStatus: "예약 · 결제 상태",
    dayOne: "DAY 1 · 6월 14일",
    done: "완료",
    totalEstimate: "총 예상",
    mapOffline: "지도를 불러오려면 인터넷 연결이 필요해요.",
    toastKo: "앱 언어를 한국어로 표시해요",
    toastEn: "App language changed to English",
  },
  en: {
    brandSub: "AI Travel Planner",
    navHome: "Home",
    navMap: "Map",
    navPlanner: "AI Planner",
    navGroup: "Group",
    navProfile: "Profile",
    notify: "🔔 Alerts",
    newTrip: "+ New Trip",
    heroKicker: "AI Travel OS",
    heroTitle: "Plan, map, and agree on trips in one place.",
    heroBody: "Triply turns one request into a route and schedule, then adds places your group chooses straight to the map.",
    heroPrimary: "Create With AI",
    heroMap: "View Route Map",
    heroAuto: "Today's Smart Suggestion",
    heroAutoBody: "If it rains, switch the afternoon to indoor viewpoints and a Ginza food route.",
    greeting: "Hi, Jisoo 👋",
    homeQuestion: "Where should we go?",
    searchPlaceholder: "Search city, country, or place...",
    quickAi: "✦ AI Picks",
    quickFlight: "✈ Flights",
    quickHotel: "▣ Hotels",
    myTrips: "My Trips",
    seeAll: "See All →",
    hotTitle: "✨ AI Hot Places",
    askAi: "Ask AI →",
    plannerKicker: "AI Unified Planner",
    plannerTitle: "🗼 Tokyo Trip",
    plannerMeta: "June 14 - 17 · 3 nights, 4 days",
    locationOn: "⌖ Sharing Location",
    locationOff: "⌖ Location Off",
    modeSchedule: "Plan",
    modeBookings: "Bookings",
    planTitle: "AI Travel Planner",
    chatPlaceholder: "Ex: recommend hot places",
    members: "Members",
    budget: "Budget",
    groupKicker: "Group Sync",
    groupTitle: "Travel Group",
    groupMeta: "Manage preferences, votes, and location sharing in one place.",
    voteTitle: "Place Votes",
    voteMeta: "AI can add the most-voted candidates to the schedule automatically.",
    addCandidate: "Add Candidate",
    memberStatus: "Member Status",
    profileKicker: "Profile",
    profileName: "Jisoo Kim",
    profileMeta: "Triply Pro · Food and night-view traveler",
    reset: "Reset Demo",
    completedTrips: "Completed Trips",
    savedPlaces: "Saved Places",
    aiSavedTime: "AI Time Saved",
    preferences: "Preferences",
    prefFood: "Food",
    prefSpot: "Sightseeing",
    prefRest: "Rest",
    add: "Add",
    vote: "votes",
    addToSchedule: "Add to Plan",
    bookingStatus: "Booking · Payment Status",
    dayOne: "DAY 1 · Jun 14",
    done: "Done",
    totalEstimate: "Total Estimate",
    mapOffline: "Internet connection is required to load the map.",
    toastKo: "앱 언어를 한국어로 표시해요",
    toastEn: "App language changed to English",
  },
};
const TEXT_TRANSLATIONS = {
  "예정된 여행": { en: "Upcoming Trips" },
  "방문한 나라": { en: "Countries Visited" },
  "예약한 금액": { en: "Booked Spend" },
  "여행 동료": { en: "Travel Friends" },
  "2026년": { en: "2026" },
  "평생 기록": { en: "Lifetime" },
  "항공 · 숙소": { en: "Flights · Hotels" },
  "그룹 멤버": { en: "Group Members" },
  "도쿄": { en: "Tokyo" },
  "파리": { en: "Paris" },
  "발리": { en: "Bali" },
  "일본": { en: "Japan" },
  "프랑스": { en: "France" },
  "인도네시아": { en: "Indonesia" },
  "6월 14일": { en: "Jun 14" },
  "8월 2일": { en: "Aug 2" },
  "미정": { en: "TBD" },
  "3박 4일": { en: "3 nights, 4 days" },
  "6박 7일": { en: "6 nights, 7 days" },
  "계획중": { en: "Planning" },
  "신주쿠": { en: "Shinjuku" },
  "하라주쿠": { en: "Harajuku" },
  "시부야": { en: "Shibuya" },
  "긴자": { en: "Ginza" },
  "온라인": { en: "Online" },
  "항공권": { en: "Flights" },
  "숙소": { en: "Hotel" },
  "식비": { en: "Food" },
  "동선 최적화": { en: "Route Optimization" },
  "날씨 대체": { en: "Weather Backup" },
  "그룹 타협": { en: "Group Compromise" },
  "15:30 메이지 신궁 뒤 시부야 야경이 가장 자연스러워요.": { en: "After Meiji Shrine at 15:30, Shibuya's night view is the smoothest next stop." },
  "비가 오면 스카이트리 대신 실내 전망/쇼핑 코스로 바꿀 수 있어요.": { en: "If it rains, switch Skytree to an indoor viewpoint and shopping route." },
  "미식 2명, 관광 1명 취향이면 점심은 맛집, 오후는 산책 코스가 좋아요.": { en: "For two food lovers and one sightseer, do lunch first and a walkable route after." },
  "질문하면 AI가 후보를 보여주고, 선택한 장소를 일정에 바로 추가해요.": { en: "Ask AI for candidates, then add selected places straight to your plan." },
  "핫플, 맛집, 숙소를 물어보면 후보를 보여주고 일정에 바로 추가해요.": { en: "Ask for hot places, food, or hotels, then add candidates straight to the schedule." },
};
const PLACE_TEXT = {
  "인천 → 나리타": { en: "Incheon → Narita" },
  "이치란 라멘": { en: "Ichiran Ramen" },
  "메이지 신궁": { en: "Meiji Shrine" },
  "도쿄 스테이 호텔": { en: "Tokyo Stay Hotel" },
  "시부야 스카이": { en: "Shibuya Sky" },
  "츠키지 시장": { en: "Tsukiji Market" },
  "도쿄 스카이트리": { en: "Tokyo Skytree" },
  "인천 → 나리타 항공권": { en: "Incheon → Narita Flight" },
};
const SUB_TEXT = {
  "OZ102 · 이코노미 · 2시간 30분": { en: "OZ102 · Economy · 2h 30m" },
  "★ 4.9 · 신주쿠 · 예약 추천": { en: "★ 4.9 · Shinjuku · Reservation recommended" },
  "무료 입장 · 하라주쿠 도보 코스": { en: "Free entry · Harajuku walking route" },
  "체크인 · 신주쿠역 3분": { en: "Check-in · 3 min from Shinjuku Station" },
  "야경 명소 · 일몰 시간 추천": { en: "Night view spot · Best around sunset" },
  "아침 해산물 맛집": { en: "Morning seafood favorite" },
  "신주쿠 본점 · 혼밥도 편한 인기 라멘": { en: "Shinjuku main branch · Solo-friendly ramen" },
  "무료 입장 · 숲길 산책 코스": { en: "Free entry · Forest walk" },
  "야경 명소 · 일몰 시간 추천": { en: "Night view spot · Sunset recommended" },
  "아침 해산물 맛집 · 현지 분위기": { en: "Morning seafood · Local atmosphere" },
};
const PLACE_COORDS = [
  ["나리타", [35.7719, 140.3929]],
  ["인천", [37.4602, 126.4407]],
  ["이치란", [35.6938, 139.7034]],
  ["신주쿠", [35.6938, 139.7034]],
  ["메이지", [35.6764, 139.6993]],
  ["하라주쿠", [35.6702, 139.7027]],
  ["시부야", [35.6595, 139.7005]],
  ["츠키지", [35.6655, 139.7707]],
  ["긴자", [35.6717, 139.7650]],
  ["스카이트리", [35.7101, 139.8107]],
  ["호텔", [35.6947, 139.7032]],
  ["스테이", [35.6947, 139.7032]],
];
const AREA_LABELS = [
  { ko: "도쿄", en: "Tokyo", coords: [35.6762, 139.6503] },
  { ko: "신주쿠", en: "Shinjuku", coords: [35.6938, 139.7034] },
  { ko: "시부야", en: "Shibuya", coords: [35.6595, 139.7005] },
  { ko: "하라주쿠", en: "Harajuku", coords: [35.6702, 139.7027] },
  { ko: "긴자", en: "Ginza", coords: [35.6717, 139.7650] },
  { ko: "츠키지", en: "Tsukiji", coords: [35.6655, 139.7707] },
  { ko: "나리타", en: "Narita", coords: [35.7719, 140.3929] },
];

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? { ...clone(initialState), ...saved } : clone(initialState);
  } catch {
    return clone(initialState);
  }
}

function sanitizeState(nextState) {
  if (!["ko", "en"].includes(nextState.mapLanguage)) nextState.mapLanguage = "ko";
  nextState.translations = nextState.translations && typeof nextState.translations === "object" ? nextState.translations : {};
  nextState.view = "home";
  nextState.mode = "chat";
  nextState.messages = clone(initialState.messages);
  nextState.options = [];
  nextState.planMeta = initialState.planMeta;
  if (nextState.userLocation && (!Number.isFinite(nextState.userLocation.lat) || !Number.isFinite(nextState.userLocation.lng))) {
    nextState.userLocation = null;
  }
  nextState.trips = (nextState.trips || initialState.trips).map((trip) => ({
    ...initialState.trips.find((item) => item.city === trip.city),
    ...trip,
    image: trip.image?.includes("images.pexels.com") ? trip.image : initialState.trips.find((item) => item.city === trip.city)?.image,
  }));
  nextState.hotPlaces = (nextState.hotPlaces || initialState.hotPlaces).map((place) => ({
    ...initialState.hotPlaces.find((item) => item.name === place.name),
    ...place,
    image: place.image?.includes("images.pexels.com") ? place.image : initialState.hotPlaces.find((item) => item.name === place.name)?.image,
  }));
  nextState.aiBriefs = Array.isArray(nextState.aiBriefs) && nextState.aiBriefs.length
    ? nextState.aiBriefs
    : clone(initialState.aiBriefs);
  nextState.messages = (nextState.messages || initialState.messages).map((message) => {
    if (message.role !== "ai") return message;
    const cleaned = String(message.text || "")
      .split("\n\nAI 연결 안내:")[0]
      .split("\n\nAI ?곌껐")[0]
      .trim();
    return { ...message, text: cleaned || "Triply AI가 여행 계획을 도와드릴게요." };
  });
  if (String(nextState.planMeta || "").includes("fetch failed")) {
    nextState.planMeta = "AI 오프라인 · LM Studio Local Server를 켜면 실제 모델과 연결돼요.";
  }
  return nextState;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function mapCopy(key) {
  return (MAP_COPY[state.mapLanguage] || MAP_COPY.ko)[key] || MAP_COPY.ko[key] || key;
}

function copy(key) {
  return (UI_COPY[state.mapLanguage] || UI_COPY.ko)[key] || UI_COPY.ko[key] || key;
}

function text(value) {
  if (state.mapLanguage === "ko") return value;
  return state.translations?.[state.mapLanguage]?.[value] || TEXT_TRANSLATIONS[value]?.[state.mapLanguage] || value;
}

function areaName(area) {
  return area[state.mapLanguage] || area.ko;
}

function placeName(item) {
  if (state.mapLanguage === "ko") return item.name;
  return item.nameEn || state.translations?.[state.mapLanguage]?.[item.name] || PLACE_TEXT[item.name]?.[state.mapLanguage] || item.name;
}

function placeSub(item) {
  if (state.mapLanguage === "ko") return item.sub || "";
  return item.subEn || state.translations?.[state.mapLanguage]?.[item.sub] || SUB_TEXT[item.sub]?.[state.mapLanguage] || item.sub || "";
}

function embedFocusText(focus) {
  if (!focus) return "";
  if (state.mapLanguage === "ko") {
    const knownPlace = Object.entries(PLACE_TEXT).find(([, value]) => value.en === focus);
    const knownText = Object.entries(TEXT_TRANSLATIONS).find(([, value]) => value.en === focus);
    return knownPlace?.[0] || knownText?.[0] || focus;
  }
  return state.translations?.[state.mapLanguage]?.[focus] || PLACE_TEXT[focus]?.[state.mapLanguage] || TEXT_TRANSLATIONS[focus]?.[state.mapLanguage] || focus;
}

function collectTranslatableTexts() {
  const values = [
    state.planMeta,
    ...state.stats.flatMap(([label, , sub]) => [label, sub]),
    ...state.trips.flatMap((trip) => [trip.city, trip.country, trip.date, trip.nights]),
    ...state.hotPlaces.flatMap((place) => [place.name, place.loc, place.sub]),
    ...state.aiBriefs.flatMap((brief) => [brief.tag, brief.title]),
    ...state.messages.map((message) => message.text),
    ...state.options.flatMap((option) => [option.name, option.sub, option.reason]),
    ...state.schedule.flatMap((item) => [item.name, item.sub]),
    ...state.votes.flatMap((vote) => [vote.name, vote.sub]),
    ...state.members.flatMap((member) => [member[1], member[2]]),
    ...state.budget.map(([label]) => label),
  ];
  return [...new Set(values.filter((value) => typeof value === "string" && value.trim() && !/^[\d\s:.,₩¥$·+-]+$/.test(value)))];
}

async function translateVisibleState(targetLanguage) {
  if (targetLanguage === "ko") return;
  state.translations ||= {};
  state.translations[targetLanguage] ||= {};
  const texts = collectTranslatableTexts().filter((value) => !state.translations[targetLanguage][value]);
  if (!texts.length) return;
  const response = await fetch("/api/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ target: targetLanguage, texts }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "번역에 실패했어요.");
  state.translations[targetLanguage] = { ...state.translations[targetLanguage], ...(data.translations || {}) };
  saveState();
}

function applyStaticTranslations() {
  document.documentElement.lang = state.mapLanguage;
  document.title = state.mapLanguage === "ko" ? "Triply | AI 여행 플래너" : "Triply | AI Travel Planner";
  $(".brand span").textContent = copy("brandSub");
  const desktopNav = $$('[data-nav-surface="desktop"] button');
  [copy("navHome"), copy("navMap"), copy("navPlanner"), copy("navGroup"), copy("navProfile")].forEach((label, index) => {
    if (desktopNav[index]) desktopNav[index].textContent = label;
  });
  const bookingNav = $('[data-nav-surface="desktop"] [data-nav="booking"]');
  if (bookingNav) bookingNav.textContent = state.mapLanguage === "ko" ? "예약" : "Bookings";
  const mobileNav = $$('[data-nav-surface="mobile"] button');
  [copy("navHome"), copy("navMap"), copy("navPlanner"), copy("navGroup"), copy("navProfile")].forEach((label, index) => {
    if (mobileNav[index]) mobileNav[index].setAttribute("aria-label", label);
  });
  $("#topNotify").textContent = copy("notify");
  $(".top-actions .primary").textContent = copy("newTrip");
  $(".hero-kicker").textContent = copy("heroKicker");
  $(".home-hero h2").textContent = copy("heroTitle");
  $(".home-hero p").textContent = copy("heroBody");
  $(".hero-actions .primary").textContent = copy("heroPrimary");
  $(".hero-actions button:not(.primary)").textContent = copy("heroMap");
  $(".hero-photo-card small").textContent = copy("heroAuto");
  $(".hero-photo-card strong").textContent = copy("heroAutoBody");
  $(".mobile-hero p").textContent = copy("greeting");
  $(".mobile-hero h1").textContent = copy("homeQuestion");
  $("#searchInput").placeholder = copy("searchPlaceholder");
  const quick = $$(".quick-tabs button:not([data-nav='booking'])");
  [copy("quickAi"), copy("quickFlight"), copy("quickHotel")].forEach((label, index) => {
    if (quick[index]) quick[index].textContent = label;
  });
  const quickBooking = $(".quick-tabs [data-nav='booking']");
  if (quickBooking) quickBooking.textContent = state.mapLanguage === "ko" ? "🎟️ 예약" : "🎟️ Bookings";
  const sectionHeads = $$(".home-view .section-head");
  sectionHeads[0]?.querySelector("h2") && (sectionHeads[0].querySelector("h2").textContent = copy("myTrips"));
  sectionHeads[0]?.querySelector("button") && (sectionHeads[0].querySelector("button").textContent = copy("seeAll"));
  sectionHeads[1]?.querySelector("h2") && (sectionHeads[1].querySelector("h2").textContent = copy("hotTitle"));
  sectionHeads[1]?.querySelector("button") && (sectionHeads[1].querySelector("button").textContent = copy("askAi"));
  const plannerHead = $("#plannerView .planner-head");
  plannerHead.querySelector("p").textContent = copy("plannerKicker");
  plannerHead.querySelector("h1").textContent = copy("plannerTitle");
  plannerHead.querySelector("span").textContent = copy("plannerMeta");
  plannerHead.querySelector(".location-pill").textContent = state.locationSharing ? copy("locationOn") : copy("locationOff");
  const modeButtons = $$("#modeTabs button");
  if (modeButtons[1]) modeButtons[1].textContent = copy("modeSchedule");
  if (modeButtons[2]) modeButtons[2].textContent = copy("modeBookings");
  $("#planTitle").textContent = copy("planTitle");
  $("#chatInput").placeholder = copy("chatPlaceholder");
  const plannerSideTitles = $$("#plannerView .side-card h3");
  if (plannerSideTitles[0]) plannerSideTitles[0].textContent = copy("members");
  if (plannerSideTitles[1]) plannerSideTitles[1].textContent = copy("budget");
  const groupHead = $("#groupView .planner-head");
  groupHead.querySelector("p").textContent = copy("groupKicker");
  groupHead.querySelector("h1").textContent = copy("groupTitle");
  groupHead.querySelector("span").textContent = copy("groupMeta");
  groupHead.querySelector(".location-pill").textContent = state.locationSharing ? copy("locationOn") : copy("locationOff");
  const groupSummary = $("#groupView .plan-summary");
  groupSummary.querySelector("strong").textContent = copy("voteTitle");
  groupSummary.querySelector("span").textContent = copy("voteMeta");
  groupSummary.querySelector("button").textContent = copy("addCandidate");
  $("#groupView .side-card h3").textContent = copy("memberStatus");
  const profileHead = $("#profileView .planner-head");
  profileHead.querySelector("p").textContent = copy("profileKicker");
  profileHead.querySelector("h1").textContent = copy("profileName");
  profileHead.querySelector("span").textContent = copy("profileMeta");
  $("#resetDemo").textContent = copy("reset");
  const profileStats = $$("#profileView .profile-grid span");
  [copy("completedTrips"), copy("savedPlaces"), copy("aiSavedTime")].forEach((label, index) => {
    if (profileStats[index]) profileStats[index].textContent = label;
  });
  $("#profileView .side-card h3").textContent = copy("preferences");
  const prefLabels = $$("#profileView .pref-row");
  [copy("prefFood"), copy("prefSpot"), copy("prefRest")].forEach((label, index) => {
    if (prefLabels[index]) prefLabels[index].childNodes[0].textContent = `${label} `;
  });
  const languageSelects = ["mapLanguage", "profileLanguage"].map((id) => $(`#${id}`)).filter(Boolean);
  languageSelects.forEach((select) => {
    if (select.options[0]) select.options[0].textContent = "한국어";
    if (select.options[1]) select.options[1].textContent = "English";
  });
  const settingsTitle = $("#settingsTitle");
  if (settingsTitle) settingsTitle.textContent = state.mapLanguage === "ko" ? "설정" : "Settings";
  const languageLabel = $("#languageSettingLabel");
  if (languageLabel) languageLabel.textContent = state.mapLanguage === "ko" ? "언어" : "Language";
}

function renderAll() {
  ensureBookingSurface();
  applyStaticTranslations();
  renderShell();
  renderHome();
  renderPlanner();
  renderMap();
  renderGroup();
  renderProfile();
  renderBooking();
  saveState();
}

function ensureBookingSurface() {
  const desktopNav = $('[data-nav-surface="desktop"]');
  if (desktopNav && !desktopNav.querySelector('[data-nav="booking"]')) {
    desktopNav.insertAdjacentHTML("beforeend", `<button data-nav="booking">예약</button>`);
  }
  if (!$("#bookingView")) {
    $(".main").insertAdjacentHTML("beforeend", `
      <section class="view booking-view" id="bookingView">
        <header class="planner-head">
          <div>
            <p>Booking OS</p>
            <h1>예약 센터</h1>
            <span>항공권, 숙소, 입장권, 결제 상태를 한 곳에서 확인해요.</span>
          </div>
          <button class="location-pill" data-nav="planner">AI에게 요청</button>
        </header>
        <section class="booking-grid" id="bookingGrid"></section>
        <section class="booking-summary-card" id="bookingSummary"></section>
      </section>
    `);
  }
}

function renderShell() {
  $$(".view").forEach((view) => view.classList.remove("active"));
  $(`#${state.view}View`)?.classList.add("active");
  $$("[data-nav]").forEach((button) => button.classList.toggle("active", button.dataset.nav === state.view));

  $("#desktopTitle").textContent =
    state.view === "home" ? copy("homeQuestion") :
    state.view === "map" ? (state.mapLanguage === "ko" ? "지도에서 여행을 실행해요" : "Run Your Trip From The Map") :
    state.view === "group" ? (state.mapLanguage === "ko" ? "취향을 맞추고 같이 움직여요" : "Align Preferences And Move Together") :
    state.view === "profile" ? (state.mapLanguage === "ko" ? "내 여행 취향과 기록" : "Travel Preferences And Records") :
    state.view === "booking" ? (state.mapLanguage === "ko" ? "예약과 결제를 한 곳에서" : "Bookings And Payments In One Place") :
    (state.mapLanguage === "ko" ? "AI가 일정을 바로 반영해요" : "AI Updates Your Plan Directly");
}

function renderHome() {
  let aiDeck = $("#aiHomeDeck");
  if (!$(".quick-tabs [data-nav='booking']")) {
    $(".quick-tabs button")?.insertAdjacentHTML("afterend", `<button data-nav="booking">🎟️ 예약</button>`);
  }
  if (!aiDeck) {
    $(".quick-tabs").insertAdjacentHTML("afterend", `
      <section class="ai-home-deck" id="aiHomeDeck"></section>
      <section class="timeline-card" id="timelineCard"></section>
      <section class="tip-list-card" id="tipListCard"></section>
      <section class="triply-os-section" id="triplyOsSection"></section>
      <section class="fare-watch-section" id="fareWatchSection"></section>
      <section class="benefit-section" id="benefitSection"></section>
      <section class="travelog-section" id="travelogSection"></section>
      <section class="voice-ask-card" data-nav="planner">
        <div>
          <strong>\uB354 \uAD81\uAE08\uD55C \uAC8C \uC788\uC73C\uC2E0\uAC00\uC694?</strong>
          <span>\uC5EC\uD589 \uAD00\uB828 \uC9C8\uBB38\uC744 \uD574\uBCF4\uC138\uC694.</span>
        </div>
        <b>\uD83C\uDFA4</b>
      </section>
    `);
    aiDeck = $("#aiHomeDeck");
  }

  aiDeck.innerHTML = `
    <div class="ai-home-top">
      <span>\u2728 AI \uC5EC\uD589 \uD50C\uB798\uB108</span>
      <button data-nav="planner">\u2728</button>
    </div>
    <h2>\uB3C4\uCFC4 \uC5EC\uD589, \uC124\uB808\uB124\uC694! \u2708\uFE0F</h2>
    <p>\uC9C0\uC218\uB2D8\uC744 \uC704\uD55C \uB9DE\uCDA4 \uCD94\uCC9C\uC774\uC5D0\uC694.</p>
    <div class="smart-card-row">
      <button class="smart-card rain" data-ask="\uBE44\uC624\uB294 \uB0A0 \uB3C4\uCFC4 \uC2E4\uB0B4 \uCF54\uC2A4 \uCD94\uCC9C\uD574\uC918">
        <i>\uD83C\uDF27\uFE0F</i><strong>\uC624\uB298 \uBE44 \uC640\uC694 \u2614</strong><span>\uC6B0\uC0B0 \uCC59\uAE30\uACE0 \uC2E4\uB0B4 \uBA85\uC18C \uC911\uC2EC\uC73C\uB85C \uC77C\uC815 \uC9DC\uB4DC\uB838\uC5B4\uC694.</span><em>\uC2E4\uB0B4 \uCF54\uC2A4 \uBCF4\uAE30 \u203A</em>
      </button>
      <button class="smart-card food" data-ask="\uB3C4\uCFC4 \uADFC\uCC98 \uB300\uAE30 \uC5C6\uB294 \uB9DB\uC9D1 \uCD94\uCC9C\uD574\uC918">
        <i>\u23F1\uFE0F</i><strong>\uADFC\uCC98 \uB300\uAE30 \uC5C6\uB294 \uB9DB\uC9D1</strong><span>\uC9C0\uAE08 \uAC00\uBA74 \uC6E8\uC774\uD305 \uC5C6\uC774 \uC990\uAE38 \uC218 \uC788\uC5B4\uC694!</span><em>\uB9DB\uC9D1 \uBCF4\uAE30 \u203A</em>
      </button>
      <button class="smart-card family" data-ask="\uB3C4\uCFC4 \uC544\uC774 \uB3D9\uBC18 \uCF54\uC2A4 \uCD94\uCC9C\uD574\uC918">
        <i>\uD83D\uDC65</i><strong>\uC544\uC774 \uB3D9\uBC18 \uCD94\uCC9C</strong><span>\uC544\uC774\uC640 \uD568\uAED8 \uAC00\uAE30 \uC88B\uC740 \uD3B8\uC548\uD55C \uCF54\uC2A4\uB97C \uCD94\uCC9C\uD574\uB4DC\uB824\uC694.</span><em>\uCF54\uC2A4 \uBCF4\uAE30 \u203A</em>
      </button>
    </div>
    <div class="deck-dots"><b></b><b></b><b></b><b></b></div>
  `;

  $("#timelineCard").innerHTML = `
    <div class="timeline-head">
      <strong>\uB3C4\uCFC4 3\uBC15 4\uC77C</strong>
      <span>\uD83D\uDCC5 6.14 - 6.17</span>
    </div>
    <div class="day-pills"><b>DAY 1</b><span>DAY 2</span><span>DAY 3</span><span>DAY 4</span></div>
    <div class="mini-timeline">
      ${[
        ["\u2708\uFE0F","08:30","\uC778\uCC9C \uCD9C\uBC1C"],
        ["https://images.pexels.com/photos/15123746/pexels-photo-15123746.jpeg?auto=compress&cs=tinysrgb&w=200","11:30","\uB098\uB9AC\uD0C0 \uB3C4\uCC29"],
        ["https://images.pexels.com/photos/20511109/pexels-photo-20511109.jpeg?auto=compress&cs=tinysrgb&w=200","13:00","\uC774\uCE58\uB780 \uB77C\uBA58"],
        ["https://images.pexels.com/photos/33116250/pexels-photo-33116250.jpeg?auto=compress&cs=tinysrgb&w=200","15:00","\uC2DC\uBD80\uC57C \uC2A4\uCE74\uC774"],
        ["https://images.pexels.com/photos/15123746/pexels-photo-15123746.jpeg?auto=compress&cs=tinysrgb&w=200","19:00","\uC57C\uACBD \uBA85\uC18C"],
      ].map(([img,time,name]) => `
        <article>
          ${img.startsWith("http") ? `<i style="background-image:url('${img}')"></i>` : `<i>${img}</i>`}
          <time>${time}</time><span>${name}</span>
        </article>`).join("")}
    </div>
    <button data-nav="planner">\uC804\uCCB4 \uC77C\uC815 \uBCF4\uAE30 \u203A</button>
  `;

  $("#tipListCard").innerHTML = `
    <div class="section-head inline"><h2>AI\uAC00 \uCD94\uCC9C\uD558\uB294 \uC624\uB298\uC758 \uD301 \u2728</h2><button data-nav="planner">\uB354\uBCF4\uAE30 \u203A</button></div>
    ${[
      ["https://images.pexels.com/photos/15123746/pexels-photo-15123746.jpeg?auto=compress&cs=tinysrgb&w=300","\uC9C0\uAE08 \uB3C4\uCFC4\uD0C0\uC6CC \uC8FC\uBCC0\uC740 \uC57C\uACBD\uC774 \uC815\uB9D0 \uC608\uBED0\uC694 \uD83C\uDF19","\uC77C\uBAB0 \uC2DC\uAC04: 18:58","\uC57C\uACBD \uBA85\uC18C \uBCF4\uAE30"],
      ["https://tile.openstreetmap.org/13/7274/3229.png","\uC2DC\uBD80\uC57C \uC2A4\uCE74\uC774 \uC8FC\uBCC0 \uD63C\uC7A1\uB3C4 \uB0AE\uC544\uC694!","\uC9C0\uAE08 \uBC29\uBB38\uD558\uBA74 \uC5EC\uC720\uB86D\uAC8C \uC990\uAE38 \uC218 \uC788\uC5B4\uC694.","\uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30"],
      ["https://images.pexels.com/photos/20511109/pexels-photo-20511109.jpeg?auto=compress&cs=tinysrgb&w=300","\uC774\uCE58\uB780 \uB77C\uBA58, \uC9C0\uAE08 \uBC14\uB85C \uAC00\uBA74 \uB300\uAE30 5\uBD84!","\uC9C0\uAE08\uC774 \uAC00\uC7A5 \uD55C\uAC00\uD55C \uC2DC\uAC04\uB300\uC5D0\uC694.","\uAE38\uCC3E\uAE30"]
    ].map(([img,title,body,cta]) => `
      <button class="tip-row" data-nav="map">
        <img src="${img}" alt="" />
        <span><strong>${title}</strong><small>${body}</small></span>
        <em>${cta} \u203A</em>
      </button>`).join("")}
  `;

  $("#triplyOsSection").innerHTML = `
    <div class="section-head inline"><h2>Triply OS\uAC00 \uB2E4\uB978 \uC810</h2><button data-nav="planner">AI\uB85C \uC2DC\uC791 \u203A</button></div>
    <div class="os-grid">
      ${[
        ["\uD83E\uDD1D", "\uADF8\uB8F9 \uD0C0\uD611 AI", "\uCE5C\uAD6C\uB4E4\uC758 \uB9DB\uC9D1, \uAD00\uAD11, \uD734\uC2DD \uCDE8\uD5A5\uC744 \uAC19\uC774 \uBD84\uC11D\uD574 \uC77C\uC815\uC73C\uB85C \uBC14\uB85C \uBC14\uAFC9\uC694."],
        ["\uD83D\uDDFA\uFE0F", "\uC9C0\uB3C4\uC5D0 \uBC14\uB85C \uBC18\uC601", "\uD56B\uD50C\uC744 \uACE0\uB974\uBA74 \uC2DC\uAC04, \uB3D9\uC120, \uC9C0\uB3C4 \uD540\uAE4C\uC9C0 \uD55C \uBC88\uC5D0 \uCD94\uAC00\uB3FC\uC694."],
        ["\uD83D\uDCB3", "\uC608\uC57D\u00B7\uC608\uC0B0 \uCD94\uC801", "\uD56D\uACF5, \uC219\uC18C, \uC785\uC7A5\uAD8C\uC744 \uD55C \uACF3\uC5D0\uC11C \uBCF4\uACE0 \uAC00\uACA9 \uD558\uB77D\uB3C4 \uC54C\uB824\uC918\uC694."],
        ["\uD83D\uDCF6", "\uC624\uD504\uB77C\uC778 \uC5EC\uD589\uD329", "\uC9C0\uB3C4, \uC77C\uC815, \uC608\uC57D \uC815\uBCF4\uB97C \uBB36\uC5B4 \uC778\uD130\uB137\uC774 \uC5C6\uC5B4\uB3C4 \uBCFC \uC218 \uC788\uAC8C \uC900\uBE44\uD574\uC694."]
      ].map(([icon,title,body]) => `
        <article class="os-card">
          <i>${icon}</i>
          <strong>${title}</strong>
          <span>${body}</span>
        </article>`).join("")}
    </div>
  `;

  $("#fareWatchSection").innerHTML = `
    <div class="section-head inline"><h2>\uD55C\uB208\uC5D0 \uBCF4\uB294 \uD56D\uACF5 \uC2DC\uC138</h2><button data-nav="booking">\uCD5C\uC800\uAC00 \uC54C\uB9BC \uBCF4\uAE30 \u203A</button></div>
    <div class="fare-grid">
      ${[
        ["\uB3C4\uCFC4", "276,300\uC6D0", "6.14 - 6.17", "low"],
        ["\uC624\uC0AC\uCE74", "238,690\uC6D0", "6.20 - 6.24", "hot"],
        ["\uB2E4\uB0AD", "385,400\uC6D0", "7.18 - 7.23", "steady"]
      ].map(([city,price,date,tone]) => `
        <article class="fare-card ${tone}">
          <div><small>${date}</small><strong>${city}</strong><b>${price}</b></div>
          <span class="mini-bars"><i></i><i></i><i></i><i></i><i></i></span>
          <button>\uCD5C\uC800\uAC00 \uC54C\uB9BC</button>
        </article>`).join("")}
    </div>
  `;

  $("#benefitSection").innerHTML = `
    <div class="section-head inline"><h2>\uC5EC\uD589 \uD61C\uD0DD \uBAA8\uC74C</h2><button data-nav="booking">\uC804\uCCB4 \uBCF4\uAE30 \u203A</button></div>
    <div class="benefit-rail">
      ${[
        ["\uD83D\uDCF1", "eSIM 30% \uD560\uC778", "\uC720\uC2EC \uC81C\uAC70 \uC5C6\uC774 \uB85C\uBC0D \uC900\uBE44"],
        ["\uD83D\uDE97", "\uB80C\uD130\uCE74 10% \uCD94\uAC00 \uD560\uC778", "\uC81C\uC8FC\u00B7\uC77C\uBCF8 \uC5EC\uD589 \uC804\uC6A9"],
        ["\uD83C\uDFE8", "\uD638\uD154 \uAC00\uACA9 \uC778\uD558 \uC54C\uB9BC", "\uAC00\uACA9\uC774 \uB0B4\uB824\uAC00\uBA74 \uB2E4\uC2DC \uC608\uC57D \uD6C4\uBCF4 \uCD94\uCC9C"],
        ["\uD83C\uDF81", "\uBA74\uC138\uC810 \uCFE0\uD3F0", "\uD2B8\uB9BD\uB9AC \uD68C\uC6D0 \uC804\uC6A9 \uD61C\uD0DD"]
      ].map(([icon,title,body]) => `
        <article class="benefit-card">
          <i>${icon}</i>
          <div><strong>${title}</strong><span>${body}</span></div>
        </article>`).join("")}
    </div>
  `;

  $("#travelogSection").innerHTML = `
    <div class="section-head inline"><h2>\uB2E4\uB140\uC628 \uC0AC\uB78C\uB4E4\uC758 \uCC10 \uB3C4\uCFC4 \uC5EC\uD589\uAE30</h2><button>\uB354\uBCF4\uAE30 \u203A</button></div>
    <div class="travelog-rail">
      ${[
        ["https://images.pexels.com/photos/15123746/pexels-photo-15123746.jpeg?auto=compress&cs=tinysrgb&w=700", "\uB3C4\uCFC4 \uC57C\uACBD 3\uBC15 4\uC77C", "\uC9C0\uC218\uB2D8\uC758 \uC77C\uC815 \u00B7 12\uACF3"],
        ["https://images.pexels.com/photos/20511109/pexels-photo-20511109.jpeg?auto=compress&cs=tinysrgb&w=700", "\uB9DB\uC73C\uB85C \uB3CC\uC544\uBCF8 \uC2E0\uC8FC\uCFE0", "\uBBFC\uC900\uB2D8\uC758 \uC77C\uC815 \u00B7 8\uACF3"],
        ["https://images.pexels.com/photos/31148106/pexels-photo-31148106.jpeg?auto=compress&cs=tinysrgb&w=700", "\uD558\uB77C\uC8FC\uCFE0 \uC0B0\uCC45 \uCF54\uC2A4", "\uD604\uC544\uB2D8\uC758 \uC77C\uC815 \u00B7 6\uACF3"]
      ].map(([img,title,meta]) => `
        <article class="travelog-card">
          <img src="${img}" alt="" />
          <div><small>travelog</small><strong>${title}</strong><span>${meta}</span></div>
        </article>`).join("")}
    </div>
  `;

  $("#statsRow").innerHTML = state.stats.map(([label, value, sub, color]) => `
    <article class="stat-card">
      <div class="stat-lbl">${escapeHtml(text(label))}</div>
      <div class="stat-val">${escapeHtml(value)}</div>
      <div class="stat-sub"><span class="dot ${escapeHtml(color)}"></span>${escapeHtml(text(sub))}</div>
    </article>
  `).join("");

  $("#tripGrid").innerHTML = state.trips.map((trip) => `
    <button class="trip-card" style="background-image:linear-gradient(180deg,rgba(15,16,32,.08),rgba(15,16,32,.72)),url('${escapeHtml(trip.image)}'); background-color:${trip.bg}" data-trip="${escapeHtml(trip.city)}">
      <span class="emoji">${escapeHtml(trip.emoji)}</span>
      <strong>${escapeHtml(text(trip.city))}</strong>
      <small>${escapeHtml(text(trip.country))} · ${escapeHtml(text(trip.date))} · ${escapeHtml(text(trip.nights))}</small>
    </button>
  `).join("");

  $("#hotGrid").innerHTML = state.hotPlaces.map((place) => `
    <button class="hot-card" data-place="${escapeHtml(place.name)}">
      <span class="hot-photo" style="background-image:url('${escapeHtml(place.image)}')"></span>
      <span class="emoji">${escapeHtml(place.emoji)}</span>
      <span><strong>${escapeHtml(placeName(place))}</strong><small>★ ${escapeHtml(place.rating)} · ${escapeHtml(text(place.loc))}</small></span>
    </button>
  `).join("");
}

function renderPlanner() {
  $$("#modeTabs button").forEach((button) => button.classList.toggle("active", button.dataset.mode === state.mode));
  $("#planMeta").textContent = text(state.planMeta);
  $("#aiBriefs").innerHTML = state.aiBriefs.map((brief) => `
    <button class="ai-brief" data-ask="${escapeHtml(brief.ask)}">
      <small>${escapeHtml(text(brief.tag))}</small>
      <strong>${escapeHtml(text(brief.title))}</strong>
    </button>
  `).join("");
  $("#chatLog").innerHTML = state.messages.map((m) => `<div class="bubble ${m.role}">${escapeHtml(m.text)}</div>`).join("");
  $("#choices").innerHTML = state.options.map((option, index) => `
    <button class="choice-card" data-choice="${index}">
      <span class="emoji">${escapeHtml(option.emoji || "📍")}</span>
      <span><strong>${escapeHtml(placeName(option))}</strong><small>${escapeHtml(placeSub(option) || text(option.reason || ""))}</small></span>
      <span>${escapeHtml(copy("add"))}</span>
    </button>
  `).join("");

  const chatMode = state.mode === "chat";
  $("#chatLog").style.display = chatMode ? "grid" : "none";
  $("#choices").style.display = chatMode ? "grid" : "none";
  $("#dayLabel").style.display = chatMode ? "none" : "block";
  $("#scheduleList").style.display = chatMode ? "none" : "grid";

  if (state.mode === "bookings") {
    $("#dayLabel").textContent = copy("bookingStatus");
    $("#scheduleList").innerHTML = `
      <article class="schedule-card"><div class="schedule-icon flight">✈️</div><div><strong>${state.mapLanguage === "ko" ? "OZ102 항공권" : "OZ102 Flight"}</strong><small>${state.mapLanguage === "ko" ? "예약완료 · 08:30 출발" : "Booked · 08:30 departure"}</small></div><time>${copy("done")}</time></article>
      <article class="schedule-card"><div class="schedule-icon hotel">🏨</div><div><strong>${escapeHtml(placeName({ name: "도쿄 스테이 호텔" }))}</strong><small>${state.mapLanguage === "ko" ? "3박 · 신주쿠역 3분" : "3 nights · 3 min from Shinjuku Station"}</small></div><time>${copy("done")}</time></article>
    `;
  } else {
    $("#dayLabel").textContent = copy("dayOne");
    $("#scheduleList").innerHTML = state.schedule.map(scheduleCard).join("");
  }

  $("#memberList").innerHTML = state.members.map(memberRow).join("");
  $("#budgetList").innerHTML = state.budget.map(([label, value]) => `<div class="budget-row"><span>${escapeHtml(text(label))}</span><b>${escapeHtml(value)}</b></div>`).join("") +
    `<div class="budget-total"><span>${escapeHtml(copy("totalEstimate"))}</span><b>₩980,000</b></div>`;
}

function renderMap() {
  const languageSelect = $("#mapLanguage");
  if (languageSelect) languageSelect.value = state.mapLanguage;
  const profileLanguage = $("#profileLanguage");
  if (profileLanguage) profileLanguage.value = state.mapLanguage;
  const toolbar = $(".map-toolbar");
  if (toolbar) {
    toolbar.querySelector("p").textContent = mapCopy("live");
    toolbar.querySelector("h1").textContent = mapCopy("title");
    toolbar.querySelector("label span").textContent = mapCopy("language");
    toolbar.querySelector("button").textContent = mapCopy("schedule");
  }
  const panelTitle = $(".map-panel > strong");
  if (panelTitle) {
    panelTitle.innerHTML = `
      <span>${escapeHtml(mapCopy("panel"))}</span>
      <button class="locate-me" data-locate-me>${state.mapLanguage === "ko" ? "내 위치" : "My location"}</button>
    `;
  }
  $("#mapPins").innerHTML = `
    ${state.userLocation ? `<div class="user-location-note">${state.mapLanguage === "ko" ? "내 위치 표시 중" : "Showing my location"}</div>` : ""}
    <div class="map-pin-list">${state.schedule.map((item, index) => {
    const [lat, lng] = coordinatesFor(item, index);
    return `
      <button class="big-pin" data-map-focus="${index}">
        <b>${escapeHtml(item.emoji || "📍")}</b>
        <span>${escapeHtml(placeName(item))}<small>${escapeHtml(placeSub(item))}</small></span>
        <time>${escapeHtml(item.time || "")}</time>
      </button>
      <span hidden data-lat="${lat}" data-lng="${lng}"></span>
    `;
  }).join("")}</div>`;
  updateRealMap();
}

async function refreshAppConfig() {
  try {
    const response = await fetch("/api/config");
    const data = await response.json();
    state.mapProvider = data.map?.provider || "google-embed";
  } catch {
    state.mapProvider = "google-embed";
  }
  saveState();
}

function coordinatesFor(item, index = 0) {
  if (Number.isFinite(item.lat) && Number.isFinite(item.lng)) return [item.lat, item.lng];
  const haystack = `${item.name || ""} ${item.sub || ""}`;
  const matched = PLACE_COORDS.find(([keyword]) => haystack.includes(keyword));
  if (matched) return matched[1];
  const angle = (index / Math.max(state.schedule.length, 1)) * Math.PI * 2;
  return [
    TOKYO_CENTER[0] + Math.sin(angle) * 0.035,
    TOKYO_CENTER[1] + Math.cos(angle) * 0.045,
  ];
}

function mapSearchQuery(target = "") {
  if (typeof target === "object" && target && Number.isFinite(target.lat) && Number.isFinite(target.lng)) {
    return `${target.lat},${target.lng}`;
  }
  const raw = typeof target === "object" && target
    ? target.nameEn || PLACE_TEXT[target.name]?.en || target.name || ""
    : embedFocusText(String(target || ""));
  const query = String(raw).trim();
  const normalized = query.toLowerCase();
  if (!query) return "Tokyo, Japan";
  if (normalized.includes("ichiran")) return "Ichiran Ramen Shinjuku Tokyo Japan";
  if (normalized.includes("narita") || normalized.includes("incheon")) return "Narita International Airport Japan";
  if (normalized.includes("meiji")) return "Meiji Jingu Tokyo Japan";
  if (normalized.includes("shibuya")) return "Shibuya Sky Tokyo Japan";
  if (normalized.includes("skytree")) return "Tokyo Skytree Japan";
  if (normalized.includes("tsukiji")) return "Tsukiji Outer Market Tokyo Japan";
  if (normalized.includes("hotel") || normalized.includes("stay")) return "Shinjuku Station Tokyo hotel";
  return `${query}, Tokyo, Japan`;
}

function googleEmbedQuery(focus = "") {
  return mapSearchQuery(focus);
}

function googleEmbedUrl(focus = "") {
  const params = new URLSearchParams({
    q: googleEmbedQuery(focus),
    hl: state.mapLanguage,
    z: "12",
    output: "embed",
  });
  return `https://maps.google.com/maps?${params.toString()}`;
}

function updateGoogleEmbedMap(focus = googleEmbedFocus) {
  const container = $("#realMap");
  if (!container) return false;
  if (triplyMap) {
    try { triplyMap.remove(); } catch {}
    triplyMap = null;
    triplyMapLayer = null;
    triplyMarkerLayer = null;
  }
  googleEmbedFocus = focus || "";
  container.className = "real-map";
  container.removeAttribute("tabindex");
  container.innerHTML = `
    <iframe
      class="google-embed-map"
      title="Triply Google map"
      src="${escapeHtml(googleEmbedUrl(googleEmbedFocus))}"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      allowfullscreen>
    </iframe>
  `;
  return true;
}

function ensureRealMap() {
  const container = $("#realMap");
  if (state.mapProvider === "google-embed") return updateGoogleEmbedMap();
  if (!container || typeof L === "undefined") {
    if (container) container.innerHTML = `<div class="map-offline">${escapeHtml(copy("mapOffline"))}</div>`;
    return false;
  }
  if (triplyMap) return true;
  triplyMap = L.map(container, { zoomControl: true, attributionControl: true }).setView(TOKYO_CENTER, 12);
  triplyMapLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap",
  }).addTo(triplyMap);
  triplyMarkerLayer = L.layerGroup().addTo(triplyMap);
  return Boolean(triplyMapLayer);
}

function updateRealMap() {
  if (state.mapProvider === "google-embed") {
    updateGoogleEmbedMap();
    return;
  }
  if (!ensureRealMap()) return;
  triplyMarkerLayer.clearLayers();
  const bounds = [];
  state.schedule.forEach((item, index) => {
    const coords = coordinatesFor(item, index);
    bounds.push(coords);
    const icon = L.divIcon({
      html: `<div class="map-marker">${escapeHtml(item.emoji || "📍")}</div>`,
      className: "",
      iconSize: [34, 34],
      iconAnchor: [17, 17],
      popupAnchor: [0, -18],
    });
    L.marker(coords, { icon })
      .bindPopup(`<strong>${escapeHtml(item.time || "")} · ${escapeHtml(placeName(item))}</strong><br>${escapeHtml(placeSub(item))}`)
      .addTo(triplyMarkerLayer);
  });
  if (state.userLocation) {
    const coords = [state.userLocation.lat, state.userLocation.lng];
    bounds.push(coords);
    L.circleMarker(coords, {
      radius: 9,
      color: "#111827",
      weight: 3,
      fillColor: "#4f8cff",
      fillOpacity: 0.9,
    }).bindPopup(state.mapLanguage === "ko" ? "내 위치" : "My location").addTo(triplyMarkerLayer);
  }
  setTimeout(() => {
    triplyMap.invalidateSize();
    if (bounds.length > 1) triplyMap.fitBounds(bounds, { padding: [58, 58], maxZoom: 14 });
    else if (bounds.length === 1) triplyMap.setView(bounds[0], 14);
  }, 80);
}

function locateMe() {
  if (!navigator.geolocation) {
    showToast(state.mapLanguage === "ko" ? "이 브라우저는 위치 기능을 지원하지 않아요." : "This browser does not support location.");
    return;
  }
  showToast(state.mapLanguage === "ko" ? "현재 위치를 찾는 중..." : "Finding your location...");
  navigator.geolocation.getCurrentPosition(
    (position) => {
      state.userLocation = {
        lat: Number(position.coords.latitude.toFixed(6)),
        lng: Number(position.coords.longitude.toFixed(6)),
      };
      googleEmbedFocus = state.userLocation;
      if (state.mapProvider === "google-embed") updateGoogleEmbedMap(state.userLocation);
      renderAll();
      showToast(state.mapLanguage === "ko" ? "내 위치를 지도에 표시했어요." : "Your location is on the map.");
    },
    () => {
      showToast(state.mapLanguage === "ko" ? "위치 권한을 허용해야 해요." : "Allow location permission first.");
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
  );
}

function renderGroup() {
  $("#toggleLocation").textContent = state.locationSharing ? copy("locationOn") : copy("locationOff");
  $("#voteList").innerHTML = [...state.votes].sort((a, b) => b.count - a.count).map((vote) => {
    const index = state.votes.indexOf(vote);
    return `
      <article class="vote-card">
        <span class="emoji">${escapeHtml(vote.emoji)}</span>
        <div><strong>${escapeHtml(placeName(vote))}</strong><small>${escapeHtml(placeSub(vote))}</small></div>
        <button data-vote="${index}">${vote.count}${state.mapLanguage === "ko" ? "" : " "}${escapeHtml(copy("vote"))}</button>
        <button data-add-vote="${index}">${escapeHtml(copy("addToSchedule"))}</button>
      </article>
    `;
  }).join("");
  $("#groupMemberList").innerHTML = state.members.map(memberRow).join("");
}

function renderProfile() {
  const settingsCard = $("#settingsTitle")?.closest(".side-card");
  const profileSide = $("#profileView .planner-side");
  if (settingsCard && profileSide && !profileSide.contains(settingsCard)) {
    profileSide.prepend(settingsCard);
  }
  if (profileSide && !$("#bookingProfileCard")) {
    profileSide.insertAdjacentHTML("beforeend", `
      <section class="side-card" id="bookingProfileCard">
        <h3>${state.mapLanguage === "ko" ? "예약" : "Bookings"}</h3>
        <button class="profile-link-button" data-nav="booking">${state.mapLanguage === "ko" ? "예약 센터 열기" : "Open booking center"}</button>
      </section>
    `);
  }
  const profileLanguage = $("#profileLanguage");
  if (profileLanguage) profileLanguage.value = state.mapLanguage;
  $("#savedCount").textContent = String(state.schedule.length);
  $("#prefFood").value = state.preferences.food;
  $("#prefSpot").value = state.preferences.spot;
  $("#prefRest").value = state.preferences.rest;
}

function renderBooking() {
  if (!$("#bookingGrid")) return;
  const ko = state.mapLanguage === "ko";
  const cards = [
    { icon: "✈️", title: ko ? "OZ102 항공권" : "OZ102 Flight", meta: ko ? "인천 → 나리타 · 08:30 출발" : "Incheon → Narita · 08:30 departure", status: ko ? "예약완료" : "Booked", tone: "blue" },
    { icon: "🏨", title: ko ? "도쿄 스테이 호텔" : "Tokyo Stay Hotel", meta: ko ? "신주쿠역 3분 · 3박" : "3 min from Shinjuku · 3 nights", status: ko ? "예약완료" : "Booked", tone: "purple" },
    { icon: "🎟️", title: ko ? "시부야 스카이" : "Shibuya Sky", meta: ko ? "19:00 입장 · QR 티켓 준비됨" : "19:00 entry · QR ticket ready", status: ko ? "확정" : "Confirmed", tone: "gold" },
    { icon: "🍣", title: ko ? "스시 다이 대기 알림" : "Sushi Dai Wait Alert", meta: ko ? "대기 20분 이하일 때 알림" : "Notify under 20 min wait", status: ko ? "자동추적" : "Tracking", tone: "green" },
  ];
  $("#bookingGrid").innerHTML = cards.map((card) => `
    <article class="booking-card ${card.tone}">
      <i>${card.icon}</i>
      <div><strong>${escapeHtml(card.title)}</strong><span>${escapeHtml(card.meta)}</span></div>
      <b>${escapeHtml(card.status)}</b>
    </article>
  `).join("");
  $("#bookingSummary").innerHTML = `
    <div><small>${ko ? "총 예약 금액" : "Total booking cost"}</small><strong>₩1,240,000</strong></div>
    <div><small>${ko ? "예약 완료" : "Booked"}</small><strong>4</strong></div>
    <div><small>${ko ? "AI 절약" : "AI saved"}</small><strong>₩180K</strong></div>
  `;
  let bookingExtras = $("#bookingExtras");
  if (!bookingExtras) {
    $("#bookingSummary").insertAdjacentHTML("afterend", `<section class="booking-extras" id="bookingExtras"></section>`);
    bookingExtras = $("#bookingExtras");
  }
  bookingExtras.innerHTML = `
    <article class="price-alert-card">
      <div>
        <small>${ko ? "AI 가격 추적" : "AI Price Watch"}</small>
        <strong>${ko ? "호텔 가격이 내려가면 다시 예약 후보를 알려드려요." : "If hotel prices drop, Triply suggests better rebooking options."}</strong>
        <span>${ko ? "도쿄 스테이 호텔 기준 · 현재보다 8% 낮아지면 알림" : "Tokyo Stay Hotel · alert when 8% lower"}</span>
      </div>
      <button>${ko ? "알림 켜기" : "Turn on"}</button>
    </article>
    <div class="booking-mini-grid">
      ${[
        ["📶", ko ? "eSIM 30% 할인" : "30% off eSIM", ko ? "해외 데이터 로밍 준비" : "Data roaming ready"],
        ["🚗", ko ? "렌터카 혜택" : "Rental deal", ko ? "일본 렌터카 보험 포함" : "Japan rental with insurance"],
        ["🎁", ko ? "면세 쿠폰" : "Duty-free coupon", ko ? "공항 쇼핑 전 자동 저장" : "Saved before airport shopping"]
      ].map(([icon,title,body]) => `
        <article>
          <i>${icon}</i>
          <strong>${title}</strong>
          <span>${body}</span>
        </article>`).join("")}
    </div>
  `;
}

function scheduleCard(item) {
  return `
    <article class="schedule-card">
      <div class="schedule-icon ${escapeHtml(item.type)}">${escapeHtml(item.emoji || "📍")}</div>
      <div><strong>${escapeHtml(placeName(item))}</strong><small>${escapeHtml(placeSub(item))}</small></div>
      <time>${escapeHtml(item.time)}</time>
    </article>
  `;
}

function memberRow([initial, name, status]) {
  return `<div class="member-row"><b>${escapeHtml(initial)}</b><span>${escapeHtml(state.mapLanguage === "ko" ? name : name.replace("김지수", "Jisoo Kim").replace("민준", "Minjun").replace("현아", "Hyuna"))}</span><em>${escapeHtml(text(status))}</em></div>`;
}

function setView(view) {
  if (["home", "map", "planner", "group", "profile", "booking"].includes(view)) {
    state.view = view;
    renderAll();
  }
}

function setMode(mode) {
  state.mode = mode;
  state.view = "planner";
  renderAll();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function clientFallbackOptions(text) {
  if (/(\uD30C\uB9AC|paris)/i.test(text) && /(\uCD94\uCC9C|\uB9DB\uC9D1|restaurant|recommend)/i.test(text)) {
    return [
      { name: "\uB4C0 \uD398\uC778 \uC5D0 \uB370 \uC774\uB370", emoji: "\uD83E\uDD50", type: "food", time: "09:00", sub: "\uC804\uD1B5 \uD504\uB791\uC2A4 \uC870\uC2DD \u00B7 \uD30C\uB9AC \uBE0C\uB7F0\uCE58" },
      { name: "\uBE44\uC2A4\uD2B8\uB85C \uBE45\uD1A0\uB974", emoji: "\uD83C\uDF7D\uFE0F", type: "food", time: "19:00", sub: "\uD504\uB80C\uCE58 \uBE44\uC2A4\uD2B8\uB85C \u00B7 \uC800\uB141 \uC608\uC57D \uCD94\uCC9C" },
      { name: "\uCE74\uD398 \uB4DC \uD50C\uB85C\uB974", emoji: "\u2615", type: "food", time: "15:00", sub: "\uC0DD\uC81C\uB974\uB9F9 \uCE74\uD398 \u00B7 \uB514\uC800\uD2B8 \uD56B\uD50C" },
    ];
  }
  return [];
}

function localFallback(text) {
  if (/핫플|추천|관광|장소|뭐/.test(text)) {
    return { reply: "도쿄에서 일정에 넣기 좋은 핫플을 골라봤어요. 마음에 드는 곳을 누르면 일정과 지도에 바로 추가돼요.", options: state.hotPlaces.filter((p) => p.type === "spot") };
  }
  if (/항공|비행|티켓/.test(text)) {
    return { reply: "6월 14일 출발 기준으로 항공권 후보를 찾았어요.", options: [{ name: "인천 → 나리타 항공권", emoji: "✈️", type: "flight", time: "08:30", sub: "OZ102 · 2시간 30분 · 오전 출발", x: 12, y: 18 }] };
  }
  if (/숙소|호텔/.test(text)) {
    return { reply: "동선에 맞는 숙소 후보를 골라봤어요.", options: [{ name: "도쿄 스테이 호텔", emoji: "🏨", type: "hotel", time: "21:00", sub: "신주쿠역 3분 · 평점 4.6", x: 18, y: 22 }] };
  }
  return { reply: "좋아요. 여행지, 날짜, 인원, 원하는 스타일을 말해주면 일정 후보를 만들어드릴게요.", options: [] };
}

async function askModel(text) {
  const endpoint = location.protocol === "file:" ? "http://127.0.0.1:8787/api/chat" : "/api/chat";
  const history = state.messages
    .filter((message) => message.text && !/생각|thinking|\?앷컖/.test(message.text))
    .slice(-8)
    .map((message) => ({ role: message.role === "ai" ? "assistant" : "user", content: message.text }));
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: text, messages: history, schedule: state.schedule, hotPlaces: state.hotPlaces }),
    signal: controller.signal,
  }).finally(() => clearTimeout(timer));
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "AI 서버에 연결하지 못했습니다.");
  return data;
}

async function sendMessage(text) {
  const clean = text.trim();
  if (!clean) return;
  state.view = "planner";
  state.mode = "chat";
  state.messages.push({ role: "user", text: clean }, { role: "ai", text: "생각 중..." });
  state.options = [];
  renderAll();

  try {
    const result = await askModel(clean);
    state.messages.pop();
    state.messages.push({ role: "ai", text: result.reply || "일정을 만들었어요." });
    state.options = Array.isArray(result.options) ? result.options : [];
    if (!state.options.length) state.options = clientFallbackOptions(clean);
    if (result.scheduleItem) addToSchedule(result.scheduleItem, false);
    state.planMeta = state.options.length ? "후보를 선택하면 일정과 지도에 반영돼요." : "AI 응답이 도착했어요.";
  } catch (error) {
    const fallback = localFallback(clean);
    state.messages.pop();
    state.messages.push({ role: "ai", text: fallback.reply });
    state.options = fallback.options;
    state.planMeta = "AI 오프라인 · LM Studio Local Server를 켜면 실제 모델과 연결돼요.";
  }
  if (state.mapLanguage !== "ko") {
    try {
      await translateVisibleState(state.mapLanguage);
    } catch {
      // Keep the untranslated response if the local model is unavailable.
    }
  }
  renderAll();
}

function addToSchedule(option, announce = true) {
  const item = {
    time: option.time || "14:00",
    name: option.name,
    sub: option.sub || option.reason || "AI 추천 장소",
    type: option.type || "spot",
    emoji: option.emoji || "📍",
    x: option.x || 30 + state.schedule.length * 8,
    y: option.y || 28 + state.schedule.length * 9,
  };
  const [lat, lng] = coordinatesFor(item, state.schedule.length);
  item.lat = option.lat || lat;
  item.lng = option.lng || lng;
  if (!state.schedule.some((entry) => entry.name === item.name && entry.time === item.time)) {
    state.schedule = [...state.schedule, item].sort((a, b) => a.time.localeCompare(b.time));
  }
  state.options = [];
  state.planMeta = `${item.name} 추가됨 · 일정 ${state.schedule.length}개 · 앱/웹 동기화됨`;
  if (announce) showToast(`${item.name}을 일정에 추가했어요`);
  renderAll();
}

async function changeLanguage(value) {
  state.mapLanguage = value;
  renderAll();
  if (state.mapLanguage !== "ko") {
    showToast("Translating with local AI...");
    try {
      await translateVisibleState(state.mapLanguage);
    } catch {
      showToast("AI translation unavailable. Using saved translations.");
    }
  }
  showToast(state.mapLanguage === "ko" ? copy("toastKo") : copy("toastEn"));
  renderAll();
}

async function refreshAiStatus() {
  try {
    const response = await fetch("/api/ai-status");
    const data = await response.json();
    state.aiStatus = data.ok ? "online" : "offline";
    if (data.ok && /LM Studio|AI 오프라인|Local Server/.test(state.planMeta)) {
      state.planMeta = "핫플, 맛집, 숙소를 물어보면 후보를 보여주고 일정에 바로 추가해요.";
    } else if (!data.ok && /LM Studio|Local Server/.test(state.planMeta)) {
      state.planMeta = "질문하면 후보를 보여주고 선택한 장소를 일정에 바로 추가해요.";
    }
  } catch {
    state.aiStatus = "offline";
    if (/LM Studio|Local Server/.test(state.planMeta)) {
      state.planMeta = "질문하면 후보를 보여주고 선택한 장소를 일정에 바로 추가해요.";
    }
  }
  renderAll();
}

document.addEventListener("click", (event) => {
  const locateButton = event.target.closest("[data-locate-me]");
  if (locateButton) {
    locateMe();
    return;
  }

  const mapFocus = event.target.closest("[data-map-focus]");
  if (mapFocus) {
    const item = state.schedule[Number(mapFocus.dataset.mapFocus)];
    if (item) {
    if (state.mapProvider === "google-embed") {
      updateGoogleEmbedMap(item);
      showToast(`${placeName(item)} ${state.mapLanguage === "ko" ? "지도를 열었어요" : "opened on the map"}`);
      return;
    }
      const [lat, lng] = coordinatesFor(item, Number(mapFocus.dataset.mapFocus));
      triplyMap.setView([lat, lng], 15);
      showToast(`${item.name} 위치로 이동했어요`);
    }
    return;
  }

  const nav = event.target.closest("[data-nav]");
  if (nav) return setView(nav.dataset.nav);

  const ask = event.target.closest("[data-ask]");
  if (ask) return sendMessage(ask.dataset.ask);

  const mode = event.target.closest("[data-mode]");
  if (mode) return setMode(mode.dataset.mode);

  const choice = event.target.closest("[data-choice]");
  if (choice) return addToSchedule(state.options[Number(choice.dataset.choice)]);

  const vote = event.target.closest("[data-vote]");
  if (vote) {
    state.votes[Number(vote.dataset.vote)].count += 1;
    showToast("투표했어요");
    renderAll();
    return;
  }

  const voteAdd = event.target.closest("[data-add-vote]");
  if (voteAdd) return addToSchedule(state.votes[Number(voteAdd.dataset.addVote)]);
});

$("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(`${$("#searchInput").value || "도쿄"} 여행 추천해줘`);
});

$("#filterButton").addEventListener("click", () => showToast("검색 필터를 열었어요"));

$("#mapLanguage")?.addEventListener("change", (event) => changeLanguage(event.target.value));
$("#profileLanguage")?.addEventListener("change", (event) => changeLanguage(event.target.value));

$("#chatForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#chatInput");
  const text = input.value;
  input.value = "";
  sendMessage(text);
});

$("#optimizeButton")?.addEventListener("click", () => {
  state.schedule = state.schedule.sort((a, b) => a.time.localeCompare(b.time));
  state.planMeta = "시간순으로 동선을 다시 정리했어요.";
  showToast("일정을 최적화했어요");
  renderAll();
});

$("#toggleLocation").addEventListener("click", () => {
  state.locationSharing = !state.locationSharing;
  renderAll();
});

["prefFood", "prefSpot", "prefRest"].forEach((id) => {
  $(`#${id}`).addEventListener("input", (event) => {
    const key = id.replace("pref", "").toLowerCase();
    state.preferences[key] = Number(event.target.value);
    saveState();
  });
});

$("#resetDemo").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = clone(initialState);
  showToast("데모 데이터를 초기화했어요");
  renderAll();
  refreshAiStatus();
});

renderAll();
refreshAppConfig();
refreshAiStatus();
