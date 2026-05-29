require("dotenv").config();

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const OpenAI = require("openai");

const root = __dirname;
const port = Number(process.env.PORT || 8787);
const provider = process.env.AI_PROVIDER || "lmstudio";
const lmstudioBaseUrl = (process.env.LMSTUDIO_BASE_URL || "http://127.0.0.1:1234/v1").replace(/\/chat\/completions\/?$/, "").replace(/\/$/, "");
const lmstudioModel = process.env.LMSTUDIO_MODEL || "";
const openaiModel = process.env.OPENAI_MODEL || "gpt-5-mini";
const mapProvider = process.env.MAP_PROVIDER || "google-embed";
const googleMapsApiKey = process.env.GOOGLE_MAPS_API_KEY || "";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const triplyResponseFormat = {
  type: "json_schema",
  name: "triply_planner_response",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      reply: { type: "string" },
      options: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            name: { type: "string" },
            emoji: { type: "string" },
            type: { type: "string", enum: ["spot", "food", "hotel", "flight"] },
            time: { type: "string" },
            sub: { type: "string" },
          },
          required: ["name", "emoji", "type", "time", "sub"],
        },
      },
      scheduleItem: {
        anyOf: [
          { type: "null" },
          {
            type: "object",
            additionalProperties: false,
            properties: {
              name: { type: "string" },
              emoji: { type: "string" },
              type: { type: "string", enum: ["spot", "food", "hotel", "flight"] },
              time: { type: "string" },
              sub: { type: "string" },
            },
            required: ["name", "emoji", "type", "time", "sub"],
          },
        ],
      },
    },
    required: ["reply", "options", "scheduleItem"],
  },
};

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) req.destroy();
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function safeJsonFromText(text) {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  const raw = fenced ? fenced[1] : text;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start >= 0 && end > start) return JSON.parse(raw.slice(start, end + 1));
  return JSON.parse(raw);
}

function normalizeAiResult(value) {
  return {
    reply: value.reply || value.message || "응답을 받았어요.",
    options: Array.isArray(value.options) ? value.options : [],
    scheduleItem: value.scheduleItem || null,
  };
}

function normalizeTranslationResult(value, texts) {
  const translations = value.translations && typeof value.translations === "object" ? value.translations : {};
  return Object.fromEntries(texts.map((item) => [item, translations[item] || item]));
}

function enrichTriplyResult(result, message = "") {
  const text = String(message).toLowerCase();
  const wantsOptions = /추천|핫플|맛집|숙소|호텔|항공|flight|hotel|restaurant|hot/.test(text);
  if (!wantsOptions || result.options.length) return result;
  return {
    ...result,
    reply: "도쿄에서 일정에 넣기 좋은 후보를 골라봤어요. 마음에 드는 곳을 누르면 일정과 지도에 바로 추가돼요.",
    options: [
      { name: "이치란 라멘", emoji: "🍜", type: "food", time: "13:00", sub: "★ 4.9 · 신주쿠 · 혼밥도 좋은 라멘 맛집" },
      { name: "메이지 신궁", emoji: "⛩️", type: "spot", time: "15:30", sub: "무료 입장 · 하라주쿠 숲길 산책" },
      { name: "시부야 스카이", emoji: "🌃", type: "spot", time: "18:30", sub: "★ 4.8 · 노을 시간대 야경 추천" },
      { name: "츠키지 시장", emoji: "🍣", type: "food", time: "09:00", sub: "아침 해산물 맛집 · 현지 분위기" },
    ],
  };
}

function enrichTriplyResultV2(result, message = "") {
  const text = String(message).toLowerCase();
  const wantsOptions = /(\uCD94\uCC9C|\uD56B\uD50C|\uB9DB\uC9D1|\uC219\uC18C|\uD638\uD154|\uD56D\uACF5|flight|hotel|restaurant|hot|recommend)/i.test(text);
  if (!wantsOptions || result.options.length) return result;
  return {
    ...result,
    reply: "\uB3C4\uCFC4\uC5D0\uC11C \uC77C\uC815\uC5D0 \uB123\uAE30 \uC88B\uC740 \uD6C4\uBCF4\uB97C \uACE8\uB77C\uBD24\uC5B4\uC694. \uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uACF3\uC744 \uB204\uB974\uBA74 \uC77C\uC815\uACFC \uC9C0\uB3C4\uC5D0 \uBC14\uB85C \uCD94\uAC00\uB3FC\uC694.",
    options: [
      { name: "\uC774\uCE58\uB780 \uB77C\uBA58", emoji: "\uD83C\uDF5C", type: "food", time: "13:00", sub: "\u2605 4.9 \u00B7 \uC2E0\uC8FC\uCFE0 \u00B7 \uD63C\uBC25\uB3C4 \uC88B\uC740 \uB77C\uBA58 \uB9DB\uC9D1" },
      { name: "\uBA54\uC774\uC9C0 \uC2E0\uAD81", emoji: "\u26E9\uFE0F", type: "spot", time: "15:30", sub: "\uBB34\uB8CC \uC785\uC7A5 \u00B7 \uD558\uB77C\uC8FC\uCFE0 \uC232\uAE38 \uC0B0\uCC45" },
      { name: "\uC2DC\uBD80\uC57C \uC2A4\uCE74\uC774", emoji: "\uD83C\uDF03", type: "spot", time: "18:30", sub: "\u2605 4.8 \u00B7 \uB178\uC744 \uC2DC\uAC04\uB300 \uC57C\uACBD \uCD94\uCC9C" },
      { name: "\uCE20\uD0A4\uC9C0 \uC2DC\uC7A5", emoji: "\uD83C\uDF63", type: "food", time: "09:00", sub: "\uC544\uCE68 \uD574\uC0B0\uBB3C \uB9DB\uC9D1 \u00B7 \uD604\uC9C0 \uBD84\uC704\uAE30" },
    ],
  };
}

function extractOpenAIOutputText(data) {
  if (data.output_text) return data.output_text;
  return (data.output || [])
    .flatMap((item) => item.content || [])
    .map((part) => part.text || "")
    .join("");
}

function buildSystemPrompt(body) {
  return `당신은 Triply의 한국어 AI 여행 플래너입니다.
사용자가 여행지, 맛집, 핫플, 항공권, 숙소, 일정 수정을 물어보면 간결하고 실용적으로 답하세요.
반드시 JSON만 반환하세요. 마크다운은 쓰지 마세요.

스키마:
{
  "reply": "사용자에게 보여줄 짧은 한국어 답변",
  "options": [
    {"name":"장소명","emoji":"이모지","type":"spot|food|hotel|flight","time":"HH:MM","sub":"평점 · 위치 · 팁"}
  ],
  "scheduleItem": {"name":"장소명","emoji":"이모지","type":"spot|food|hotel|flight","time":"HH:MM","sub":"설명"}
}

규칙:
- 핫플, 맛집, 숙소, 항공권 추천 요청이면 options에 2-4개 후보를 넣으세요.
- 사용자가 특정 후보를 일정에 넣어달라고 하면 scheduleItem을 채우세요.
- 사용자가 단순히 질문하면 reply 중심으로 답하세요.
- type은 반드시 spot, food, hotel, flight 중 하나만 사용하세요.

현재 일정: ${JSON.stringify(body.schedule || [])}
기본 추천 장소: ${JSON.stringify(body.hotPlaces || [])}`;
}

function buildTriplySystemPrompt(body) {
  return `You are Triply, a Korean AI travel planner inside a travel app.
Answer in Korean. Return ONLY valid JSON. No markdown. No extra text.

JSON schema:
{
  "reply": "short Korean message for user",
  "options": [
    {"name":"place name in Korean","emoji":"emoji","type":"spot|food|hotel|flight","time":"HH:MM","sub":"rating/location/tip in Korean"}
  ],
  "scheduleItem": null
}

Rules:
- If user asks for hot places, restaurants, hotels, flights, recommendations, or "추천", return 2-4 concrete options.
- If user asks to add one specific place to schedule, set scheduleItem to that place object.
- type must be one of: spot, food, hotel, flight.
- Good Tokyo examples: 이치란 라멘, 메이지 신궁, 시부야 스카이, 츠키지 시장, 도쿄 스카이트리.
- Keep reply brief. options must be useful card candidates user can tap.

Current schedule: ${JSON.stringify(body.schedule || [])}
Known recommended places: ${JSON.stringify(body.hotPlaces || [])}`;
}

async function getLmStudioModel() {
  if (lmstudioModel) return lmstudioModel;
  const response = await fetch(`${lmstudioBaseUrl}/models`);
  const data = await response.json();
  const first = data.data?.[0]?.id;
  if (!first) throw new Error("LM Studio에 로드된 모델이 없습니다.");
  return first;
}

async function getLmStudioStatus() {
  try {
    const model = await getLmStudioModel();
    return { ok: true, provider: "lmstudio", model, baseUrl: lmstudioBaseUrl };
  } catch (error) {
    return { ok: false, provider: "lmstudio", message: error.message, baseUrl: lmstudioBaseUrl };
  }
}

async function handleLmStudio(body) {
  const model = await getLmStudioModel();
  const upstream = await fetch(`${lmstudioBaseUrl}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      temperature: 0.25,
      messages: [
        { role: "system", content: buildTriplySystemPrompt(body) },
        { role: "user", content: body.message || "" },
      ],
    }),
  });

  const data = await upstream.json().catch(() => ({}));
  if (!upstream.ok) {
    throw new Error(data.error?.message || "LM Studio 응답을 받지 못했습니다.");
  }

  const text = data.choices?.[0]?.message?.content || "";
  try {
    return enrichTriplyResultV2(normalizeAiResult(safeJsonFromText(text)), body.message);
  } catch {
    return { reply: text || "LM Studio가 응답했지만 JSON 형식이 아니었어요.", options: [], scheduleItem: null };
  }
}

async function handleOpenAI(body) {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY가 설정되지 않았습니다. 프로젝트 폴더의 .env 파일에 키를 넣어주세요.");
  }

  const response = await openai.responses.create({
    model: openaiModel,
    input: [
      { role: "developer", content: buildTriplySystemPrompt(body) },
      { role: "user", content: body.message || "" },
    ],
      text: { format: triplyResponseFormat },
  });

  try {
    return normalizeAiResult(JSON.parse(response.output_text || "{}"));
  } catch {
    return { reply: response.output_text || "OpenAI가 응답했지만 JSON 형식이 아니었어요.", options: [], scheduleItem: null };
  }
}

async function handleLmStudioTranslate(body) {
  const texts = Array.isArray(body.texts) ? body.texts.filter(Boolean).map(String).slice(0, 80) : [];
  if (!texts.length) return {};
  const target = body.target === "en" ? "English" : "Korean";
  const model = await getLmStudioModel();
  const upstream = await fetch(`${lmstudioBaseUrl}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      temperature: 0.1,
      messages: [
        {
          role: "system",
          content: `You are Triply's UI translator. Translate each source string into natural ${target}. Preserve times, ratings, prices, emoji, place names when already official, brand names, and JSON keys. Return only JSON: {"translations":{"source":"translated"}}`,
        },
        { role: "user", content: JSON.stringify({ target, texts }) },
      ],
    }),
  });
  const data = await upstream.json().catch(() => ({}));
  if (!upstream.ok) throw new Error(data.error?.message || "LM Studio translation failed.");
  return normalizeTranslationResult(safeJsonFromText(data.choices?.[0]?.message?.content || "{}"), texts);
}

async function handleOpenAITranslate(body) {
  if (!process.env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY가 설정되지 않았습니다.");
  const texts = Array.isArray(body.texts) ? body.texts.filter(Boolean).map(String).slice(0, 80) : [];
  if (!texts.length) return {};
  const target = body.target === "en" ? "English" : "Korean";
  const response = await openai.responses.create({
    model: openaiModel,
    input: [
      { role: "developer", content: `Translate each source string into natural ${target}. Preserve times, ratings, prices, emoji, place names when already official, brand names, and JSON keys. Return only JSON: {"translations":{"source":"translated"}}` },
      { role: "user", content: JSON.stringify({ target, texts }) },
    ],
    text: { format: { type: "json_object" } },
  });
  return normalizeTranslationResult(safeJsonFromText(response.output_text || "{}"), texts);
}

function routeTriplyIntent(message = "", messages = []) {
  const current = String(message).toLowerCase();
  const history = Array.isArray(messages)
    ? messages.map((item) => String(item.content || "")).join(" ").toLowerCase()
    : "";
  const isFollowUp = /(\uB2E4\uB978|\uB610|\uCD94\uAC00|else|another|more)/i.test(current);
  const text = isFollowUp ? `${history} ${current}` : current;
  const has = (...items) => items.some((item) => text.includes(item));
  const hasKo = (...items) => items.some((item) => text.includes(item));

  if (isFollowUp && (hasKo("\uD56D\uACF5", "\uBE44\uD589", "\uD56D\uACF5\uAD8C") || has("flight"))) {
    return {
      reply: "\uC751, \uB2E4\uB978 \uD56D\uACF5\uD3B8 \uD6C4\uBCF4\uB3C4 \uC788\uC5B4\uC694. \uAC00\uACA9\uACFC \uCD9C\uBC1C \uC2DC\uAC04 \uAE30\uC900\uC73C\uB85C \uCD94\uB838\uC5B4\uC694.",
      options: [
        { name: "\uC778\uCC9C \u2192 \uB098\uB9AC\uD0C0", emoji: "\u2708\uFE0F", type: "flight", time: "08:30", sub: "\uC9C1\uD56D \u00B7 \uC624\uC804 \uCD9C\uBC1C \u00B7 \uAC00\uACA9 \uC548\uC815\uC801" },
        { name: "\uC778\uCC9C \u2192 \uD558\uB124\uB2E4", emoji: "\u2708\uFE0F", type: "flight", time: "10:20", sub: "\uC9C1\uD56D \u00B7 \uB3C4\uC2EC \uC811\uADFC \uC88B\uC74C \u00B7 \uC870\uAE08 \uBE44\uC300 \uD3B8" },
        { name: "\uAE40\uD3EC \u2192 \uD558\uB124\uB2E4", emoji: "\u2708\uFE0F", type: "flight", time: "12:05", sub: "\uB3C4\uC2EC \uCD9C\uBC1C \u00B7 \uC774\uB3D9 \uC2DC\uAC04 \uC808\uC57D" },
      ],
      scheduleItem: null,
    };
  }

  if (isFollowUp && (hasKo("\uB9DB\uC9D1", "\uB77C\uBA58", "\uC2A4\uC2DC") || has("restaurant", "food"))) {
    return {
      reply: "\uC751, \uB2E4\uB978 \uB9DB\uC9D1\uB3C4 \uC788\uC5B4\uC694. \uC774\uBC88\uC5D0\uB294 \uB3D9\uC120\uC774 \uB2E4\uB978 \uD6C4\uBCF4\uB85C \uACE8\uB77C\uBD24\uC5B4\uC694.",
      options: [
        { name: "\uC544\uD504\uB9AC \uB77C\uBA58", emoji: "\uD83C\uDF5C", type: "food", time: "12:30", sub: "\uC720\uC790 \uB77C\uBA58 \u00B7 \uD558\uB77C\uC8FC\uCFE0 \uADFC\uCC98" },
        { name: "\uC6B0\uB3D9 \uC2E0", emoji: "\uD83C\uDF5C", type: "food", time: "13:30", sub: "\uC2E0\uC8FC\uCFE0 \uC6B0\uB3D9 \uB9DB\uC9D1 \u00B7 \uB300\uAE30 \uC788\uC74C" },
        { name: "\uC2A4\uC2DC \uB2E4\uC774", emoji: "\uD83C\uDF63", type: "food", time: "19:00", sub: "\uCE20\uD0A4\uC9C0 \u00B7 \uC624\uB9C8\uCE74\uC138 \u00B7 \uC608\uC57D \uCD94\uCC9C" },
      ],
      scheduleItem: null,
    };
  }

  if (hasKo("\uD30C\uB9AC") && hasKo("\uB9DB\uC9D1", "\uCD94\uCC9C")) {
    return {
      reply: "\uD30C\uB9AC \uB9DB\uC9D1 \uD6C4\uBCF4\uB97C \uACE8\uB77C\uBD24\uC5B4\uC694. \uB204\uB974\uBA74 \uC77C\uC815\uC5D0 \uBC14\uB85C \uCD94\uAC00\uB3FC\uC694.",
      options: [
        { name: "\uB4C0 \uD398\uC778 \uC5D0 \uB370 \uC774\uB370", emoji: "\uD83E\uDD50", type: "food", time: "09:00", sub: "\uD06C\uB8E8\uC544\uC0C1\uACFC \uCEE4\uD53C \u00B7 \uC544\uCE68 \uCD94\uCC9C" },
        { name: "\uBE44\uC2A4\uD2B8\uB85C \uBE45\uD1A0\uB974", emoji: "\uD83C\uDF7D\uFE0F", type: "food", time: "19:00", sub: "\uD504\uB80C\uCE58 \uBE44\uC2A4\uD2B8\uB85C \u00B7 \uC800\uB141 \uC608\uC57D \uCD94\uCC9C" },
        { name: "\uCE74\uD398 \uB4DC \uD50C\uB85C\uB974", emoji: "\u2615", type: "food", time: "15:00", sub: "\uC0DD\uC81C\uB974\uB9F9 \uCE74\uD398 \u00B7 \uB514\uC800\uD2B8 \uD56B\uD50C" },
      ],
      scheduleItem: null,
    };
  }

  if ((hasKo("\uD56B\uD50C", "\uBA85\uC18C", "\uAD00\uAD11") || has("hot", "spot")) && hasKo("\uB3C4\uCFC4")) {
    return {
      reply: "\uB3C4\uCFC4 \uD56B\uD50C\uC744 \uB3D9\uC120\uC774 \uC88B\uC740 \uC21C\uC11C\uB85C \uACE8\uB77C\uBD24\uC5B4\uC694.",
      options: [
        { name: "\uBA54\uC774\uC9C0 \uC2E0\uAD81", emoji: "\u26E9\uFE0F", type: "spot", time: "15:30", sub: "\uBB34\uB8CC \uC785\uC7A5 \u00B7 \uD558\uB77C\uC8FC\uCFE0 \uC232\uAE38 \uC0B0\uCC45" },
        { name: "\uC2DC\uBD80\uC57C \uC2A4\uCE74\uC774", emoji: "\uD83C\uDF03", type: "spot", time: "18:30", sub: "\u2605 4.8 \u00B7 \uB178\uC744 \uC2DC\uAC04\uB300 \uC57C\uACBD \uCD94\uCC9C" },
        { name: "\uB3C4\uCFC4 \uC2A4\uCE74\uC774\uD2B8\uB9AC", emoji: "\uD83D\uDDFC\uFE0F", type: "spot", time: "11:00", sub: "\uC804\uB9DD\uB300 \u00B7 \uC0AC\uC804 \uC608\uC57D \uCD94\uCC9C" },
      ],
      scheduleItem: null,
    };
  }

  if (hasKo("\uB9DB\uC9D1", "\uB77C\uBA58", "\uC2A4\uC2DC") || has("restaurant", "food")) {
    return {
      reply: "\uBA39\uB294 \uC77C\uC815 \uC911\uC2EC\uC73C\uB85C \uACE8\uB77C\uBD24\uC5B4\uC694.",
      options: [
        { name: "\uC774\uCE58\uB780 \uB77C\uBA58", emoji: "\uD83C\uDF5C", type: "food", time: "13:00", sub: "\u2605 4.9 \u00B7 \uC2E0\uC8FC\uCFE0 \u00B7 \uD63C\uBC25\uB3C4 \uC88B\uC740 \uB77C\uBA58" },
        { name: "\uCE20\uD0A4\uC9C0 \uC2DC\uC7A5", emoji: "\uD83C\uDF63", type: "food", time: "09:00", sub: "\uC544\uCE68 \uD574\uC0B0\uBB3C \u00B7 \uD604\uC9C0 \uBD84\uC704\uAE30" },
        { name: "\uC2A4\uC2DC \uB2E4\uC774", emoji: "\uD83C\uDF63", type: "food", time: "19:00", sub: "\uC624\uB9C8\uCE74\uC138 \u00B7 \uC608\uC57D \uD544\uC218" },
      ],
      scheduleItem: null,
    };
  }

  if (hasKo("\uC219\uC18C", "\uD638\uD154") || has("hotel")) {
    return {
      reply: "\uB3D9\uC120 \uC911\uC2EC\uC73C\uB85C \uC219\uC18C \uD6C4\uBCF4\uB97C \uCD94\uB838\uC5B4\uC694.",
      options: [
        { name: "\uB3C4\uCFC4 \uC2A4\uD14C\uC774 \uD638\uD154", emoji: "\uD83C\uDFE8", type: "hotel", time: "21:00", sub: "\uC2E0\uC8FC\uCFE0\uC5ED 3\uBD84 \u00B7 \uCCB4\uD06C\uC778 \uD3B8\uB9AC" },
        { name: "\uC2DC\uBD80\uC57C \uBD80\uD2F0\uD06C \uD638\uD154", emoji: "\uD83C\uDFE8", type: "hotel", time: "20:30", sub: "\uC57C\uACBD\uACFC \uC1FC\uD551 \uB3D9\uC120\uC5D0 \uC720\uB9AC" },
      ],
      scheduleItem: null,
    };
  }

  if (hasKo("\uD56D\uACF5", "\uBE44\uD589", "\uD56D\uACF5\uAD8C") || has("flight")) {
    return {
      reply: "\uD56D\uACF5\uD3B8\uC740 \uC624\uC804 \uCD9C\uBC1C \uAE30\uC900\uC73C\uB85C \uC77C\uC815\uC744 \uC7A1\uB294 \uAC8C \uC88B\uC544\uC694.",
      options: [
        { name: "\uC778\uCC9C \u2192 \uB098\uB9AC\uD0C0", emoji: "\u2708\uFE0F", type: "flight", time: "08:30", sub: "OZ102 \u00B7 \uC774\uCF54\uB178\uBBF8 \u00B7 2\uC2DC\uAC04 30\uBD84" },
      ],
      scheduleItem: null,
    };
  }

  if (hasKo("\uBE44", "\uB0A0\uC528", "\uC6B0\uCC9C") || has("rain", "weather")) {
    return {
      reply: "\uBE44\uAC00 \uC624\uBA74 \uC2E4\uB0B4 \uC804\uB9DD\uB300\uC640 \uC1FC\uD551 \uB3D9\uC120\uC73C\uB85C \uBC14\uAFB8\uBA74 \uC88B\uC544\uC694.",
      options: [
        { name: "\uB3C4\uCFC4 \uC2A4\uCE74\uC774\uD2B8\uB9AC", emoji: "\uD83D\uDDFC\uFE0F", type: "spot", time: "11:00", sub: "\uC2E4\uB0B4 \uC804\uB9DD\uB300 \u00B7 \uBE44\uC624\uB294 \uB0A0 \uB300\uCCB4" },
        { name: "\uAE34\uC790 \uC1FC\uD551", emoji: "\uD83D\uDECD\uFE0F", type: "spot", time: "14:00", sub: "\uC2E4\uB0B4 \uC1FC\uD551 \u00B7 \uCE74\uD398 \uB3D9\uC120" },
      ],
      scheduleItem: null,
    };
  }

  return null;
}

async function handleChat(req, res) {
  const body = JSON.parse((await readBody(req)) || "{}");
  try {
    if (provider === "openai") {
      const result = await handleOpenAI(body);
      sendJson(res, 200, enrichTriplyResultV2(result, body.message));
      return;
    }

    const routed = routeTriplyIntent(body.message, body.messages);
    if (routed) {
      sendJson(res, 200, routed);
      return;
    }

    const result = await handleLmStudio(body);
    sendJson(res, 200, enrichTriplyResultV2(result, body.message));
  } catch (error) {
    sendJson(res, 503, {
      message: provider === "openai"
        ? error.message
        : `${error.message} LM Studio에서 모델을 Load 한 뒤 Developer > Local Server를 켜고 포트 1234를 확인하세요.`,
    });
  }
}

async function handleTranslate(req, res) {
  const body = JSON.parse((await readBody(req)) || "{}");
  try {
    const translations = provider === "openai" ? await handleOpenAITranslate(body) : await handleLmStudioTranslate(body);
    sendJson(res, 200, { translations });
  } catch (error) {
    sendJson(res, 503, { message: error.message || "번역 서버에 연결하지 못했습니다.", translations: {} });
  }
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "OPTIONS") {
      sendJson(res, 204, {});
      return;
    }

    if (req.url === "/api/ai-status" && req.method === "GET") {
      sendJson(res, 200, provider === "openai"
        ? { ok: Boolean(process.env.OPENAI_API_KEY), provider: "openai", model: openaiModel }
        : await getLmStudioStatus());
      return;
    }

    if (req.url === "/api/config" && req.method === "GET") {
      sendJson(res, 200, {
        map: {
          provider: googleMapsApiKey && mapProvider === "google" ? "google" : mapProvider === "google-embed" ? "google-embed" : "osm",
          hasGoogleMapsKey: Boolean(googleMapsApiKey),
        },
      });
      return;
    }

    if ((req.url === "/api/chat" || req.url === "/api/ai/planner") && req.method === "POST") {
      await handleChat(req, res);
      return;
    }

    if (req.url === "/api/translate" && req.method === "POST") {
      await handleTranslate(req, res);
      return;
    }

    const urlPath = decodeURIComponent(req.url.split("?")[0]);
    const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
    const filePath = path.join(root, safePath === "/" || safePath === "\\" || safePath === "." ? "index.html" : safePath);
    if (!filePath.startsWith(root)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }

    fs.readFile(filePath, (error, content) => {
      if (error) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end(`Not found: ${path.relative(root, filePath)}`);
        return;
      }
      res.writeHead(200, { "Content-Type": mime[path.extname(filePath)] || "application/octet-stream" });
      res.end(content);
    });
  } catch (error) {
    sendJson(res, 500, { message: error.message || "서버 오류가 발생했습니다." });
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Triply server running at http://127.0.0.1:${port}`);
  console.log(`Static root: ${root}`);
  console.log(`AI provider: ${provider === "openai" ? "OpenAI" : `LM Studio (${lmstudioBaseUrl})`}`);
});
