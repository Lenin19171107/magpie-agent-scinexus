const ICON = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IlNjaU5leHVzIj4KICA8dGl0bGU+U2NpTmV4dXMsIDI0IHB4PC90aXRsZT4KICA8ZGVzYz5Nb29uLXdoaXRlIG5hdmlnYXRpb24gc3RhciBvbiB0d2lsaWdodCBibHVlLCB3aXRoIHRocmVlIGN1cnZlZCB0cmFpbHMgcmVhY2hpbmcgdGhyZWUgcG9pbnRzIG9mIGxpZ2h0LiBTdGFyIGFuZCBwb2ludHMgc2l0IG9uIHBpeGVsIGNlbnRlcnMuPC9kZXNjPgogIDxkZWZzPgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJzbk5pZ2h0U20iIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMTMyYTQ4Ii8+CiAgICAgIDxzdG9wIG9mZnNldD0iLjUiIHN0b3AtY29sb3I9IiMwYjFiMzIiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDYwZjIwIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPHJhZGlhbEdyYWRpZW50IGlkPSJzbkhhbG9TbSIgY3g9IjEyLjUiIGN5PSIxMi41IiByPSI5LjUiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNjc5ZmNiIiBzdG9wLW9wYWNpdHk9Ii4xOCIvPgogICAgICA8c3RvcCBvZmZzZXQ9Ii40IiBzdG9wLWNvbG9yPSIjNjc5ZmNiIiBzdG9wLW9wYWNpdHk9Ii4wOCIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM2NzlmY2IiIHN0b3Atb3BhY2l0eT0iMCIvPgogICAgPC9yYWRpYWxHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0ic25UcmFpbE1vZGVsU20iIHgxPSIxMi41IiB5MT0iMTIuNSIgeDI9IjEyLjUiIHkyPSIzLjUiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIuMTUiIHN0b3AtY29sb3I9IiM2NzlmY2IiIHN0b3Atb3BhY2l0eT0iLjUiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIuNjUiIHN0b3AtY29sb3I9IiM2NzlmY2IiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9InNuVHJhaWxUb29sU20iIHgxPSIxMi41IiB5MT0iMTIuNSIgeDI9IjIwLjUiIHkyPSIxNy41IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CiAgICAgIDxzdG9wIG9mZnNldD0iLjE1IiBzdG9wLWNvbG9yPSIjOGJiY2UyIiBzdG9wLW9wYWNpdHk9Ii41Ii8+CiAgICAgIDxzdG9wIG9mZnNldD0iLjY1IiBzdG9wLWNvbG9yPSIjOGJiY2UyIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJzblRyYWlsUmVzZWFyY2hTbSIgeDE9IjEyLjUiIHkxPSIxMi41IiB4Mj0iNC41IiB5Mj0iMTcuNSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8c3RvcCBvZmZzZXQ9Ii4xNSIgc3RvcC1jb2xvcj0iIzgzOWNkMSIgc3RvcC1vcGFjaXR5PSIuNSIvPgogICAgICA8c3RvcCBvZmZzZXQ9Ii42NSIgc3RvcC1jb2xvcj0iIzgzOWNkMSIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CgogIDxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgcng9IjMuNzUiIGZpbGw9InVybCgjc25OaWdodFNtKSIvPgogIDxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgcng9IjMuNzUiIGZpbGw9InVybCgjc25IYWxvU20pIi8+CgogIDxwYXRoIGQ9Ik0xMS4yMyAxMS42QzcuMjMgOS42MiA4LjEzIDUuMTIgMTIuMTMgMy41TDEyLjg4IDMuNUM4Ljg4IDUuMTIgOS4xMyA5LjYyIDEzLjEzIDExLjZaIiBmaWxsPSJ1cmwoI3NuVHJhaWxNb2RlbFNtKSIvPgogIDxwYXRoIGQ9Ik0xMy45NyAxMS45MkMxNy44NSA5LjYzIDIxLjM4IDEyLjg5IDIwLjcgMTcuMThMMjAuMyAxNy44MkMyMC45OCAxMy41MyAxNi44NSAxMS4yNCAxMi45NyAxMy41M1oiIGZpbGw9InVybCgjc25UcmFpbFRvb2xTbSkiLz4KICA8cGF0aCBkPSJNMTIuMzcgMTQuMDhDMTIuNzMgMTguNTcgOC4yNiAyMC4zMSA0LjcgMTcuODJMNC4zIDE3LjE4QzcuODYgMTkuNjcgMTEuNzMgMTYuOTYgMTEuMzcgMTIuNDdaIiBmaWxsPSJ1cmwoI3NuVHJhaWxSZXNlYXJjaFNtKSIvPgoKICA8Y2lyY2xlIGN4PSIxMi41IiBjeT0iMy41IiByPSIxLjYyIiBmaWxsPSIjN2NiYmU0Ii8+CiAgPGNpcmNsZSBjeD0iMjAuNSIgY3k9IjE3LjUiIHI9IjEuNjIiIGZpbGw9IiNhNmQwZWUiLz4KICA8Y2lyY2xlIGN4PSI0LjUiIGN5PSIxNy41IiByPSIxLjYyIiBmaWxsPSIjOTlhZmUyIi8+CgogIDxwYXRoIGQ9Ik0xMi41IDYuNFExMy4xIDEwLjYgMTMuNzUgMTEuMjVRMTQuNCAxMS45IDE4LjYgMTIuNVExNC40IDEzLjEgMTMuNzUgMTMuNzVRMTMuMSAxNC40IDEyLjUgMTguNlExMS45IDE0LjQgMTEuMjUgMTMuNzVRMTAuNiAxMy4xIDYuNCAxMi41UTEwLjYgMTEuOSAxMS4yNSAxMS4yNVExMS45IDEwLjYgMTIuNSA2LjRaIiBmaWxsPSIjYzZkZWY0Ii8+Cjwvc3ZnPgo=";

const RESERVED_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const MAX_MODELS = 4096;
const MAX_MODEL_ID = 400;
const MAX_NAME = 300;
const MAX_EFFORTS = 64;
const MAX_ENDPOINTS = 64;
const MAX_KEY = 8192;
const MAX_URL = 2048;
const MAX_JSON_DEPTH = 6;
const MAX_JSON_ITEMS = 128;
const MAX_JSON_KEYS = 64;
const MAX_JSON_STRING = 4000;
const EFFORT_PATTERN = /^[a-z0-9][a-z0-9._-]{0,39}$/;
const DECIMAL_PATTERN = /^(?:0|[1-9]\d*)(?:\.\d+)?$/;
const CONTROL_PATTERN = /[\u0000-\u001f\u007f]/;
const JSON_STRING_CONTROL_PATTERN = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;
const LOOPBACK_URL_PATTERN =
  /^(https?):\/\/(\[::1\]|localhost|127(?:\.\d{1,3}){3})(?::(\d{1,5}))?(\/[^\s\\?#]*)?$/i;

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function own(record, key) {
  return isRecord(record) && Object.prototype.hasOwnProperty.call(record, key)
    ? record[key]
    : undefined;
}

function cleanName(value) {
  if (typeof value !== "string") return "";
  const text = value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
  return text.length > MAX_NAME ? text.slice(0, MAX_NAME).trim() : text;
}

function cleanModelId(value) {
  if (typeof value !== "string") return "";
  if (!value || value.length > MAX_MODEL_ID || value !== value.trim() || CONTROL_PATTERN.test(value)) {
    return "";
  }
  return value;
}

function nonNegativeInt(value) {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : 0;
}

function cleanEffort(value) {
  if (typeof value !== "string") return "";
  const effort = value.trim().toLowerCase();
  return effort && effort.length <= 40 && EFFORT_PATTERN.test(effort) ? effort : "";
}

function cleanEfforts(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  const seen = new Set();
  for (const item of value) {
    const effort = cleanEffort(item);
    if (!effort || seen.has(effort)) continue;
    seen.add(effort);
    out.push(effort);
    if (out.length >= MAX_EFFORTS) break;
  }
  return out;
}

function cleanEndpoints(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  const seen = new Set();
  for (const item of value) {
    if (typeof item !== "string") continue;
    const endpoint = item.trim();
    if (
      !endpoint ||
      endpoint.length > 500 ||
      endpoint[0] !== "/" ||
      endpoint[1] === "/" ||
      /[\s\\?#\u0000-\u001f\u007f]/.test(endpoint) ||
      seen.has(endpoint)
    ) {
      continue;
    }
    seen.add(endpoint);
    out.push(endpoint);
    if (out.length >= MAX_ENDPOINTS) break;
  }
  return out;
}

function decimalText(value) {
  return typeof value === "string" && value.length <= 80 && DECIMAL_PATTERN.test(value) ? value : "";
}

function cleanPricing(value) {
  if (!isRecord(value)) return null;
  const prompt = decimalText(own(value, "prompt"));
  const completion = decimalText(own(value, "completion"));
  if (!prompt || !completion) return null;
  const out = { prompt, completion };
  for (const key of ["input_cache_read", "input_cache_write"]) {
    const decimal = decimalText(own(value, key));
    if (decimal) out[key] = decimal;
  }
  return out;
}

function cloneSafeJson(value, depth) {
  if (value === null) return { ok: true, value: null };
  const type = typeof value;
  if (type === "string") {
    if (value.length > MAX_JSON_STRING || JSON_STRING_CONTROL_PATTERN.test(value)) {
      return { ok: false };
    }
    return { ok: true, value };
  }
  if (type === "boolean") return { ok: true, value };
  if (type === "number") return Number.isFinite(value) ? { ok: true, value } : { ok: false };
  if (depth >= MAX_JSON_DEPTH) return { ok: false };
  if (Array.isArray(value)) {
    if (value.length > MAX_JSON_ITEMS) return { ok: false };
    const out = [];
    for (let index = 0; index < value.length; index += 1) {
      const child = cloneSafeJson(value[index], depth + 1);
      if (!child.ok) return { ok: false };
      out.push(child.value);
    }
    return { ok: true, value: out };
  }
  if (isRecord(value)) {
    const keys = Object.keys(value);
    if (keys.length > MAX_JSON_KEYS) return { ok: false };
    const out = {};
    for (const key of keys) {
      if (!key || key.length > 80 || RESERVED_KEYS.has(key) || CONTROL_PATTERN.test(key)) {
        return { ok: false };
      }
      const child = cloneSafeJson(value[key], depth + 1);
      if (!child.ok) return { ok: false };
      out[key] = child.value;
    }
    return { ok: true, value: out };
  }
  return { ok: false };
}

function cleanModels(value) {
  if (!Array.isArray(value)) throw new Error("Magpie models must be an array");
  if (value.length > MAX_MODELS) throw new Error("Magpie supplied too many models");
  const out = [];
  const seen = new Set();
  for (const raw of value) {
    if (!isRecord(raw)) continue;
    const id = cleanModelId(own(raw, "id"));
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const model = {
      id,
      name: cleanName(own(raw, "name")) || id,
      context: nonNegativeInt(own(raw, "context")),
      output: nonNegativeInt(own(raw, "output")),
      images: own(raw, "images") === true,
      efforts: cleanEfforts(own(raw, "efforts")),
    };
    const endpoints = cleanEndpoints(own(raw, "native_endpoints"));
    if (endpoints.length > 0) model.native_endpoints = endpoints;
    const pricing = cleanPricing(own(raw, "pricing"));
    if (pricing) model.pricing = pricing;
    const tools = own(raw, "tools");
    if (typeof tools === "boolean" || Array.isArray(tools) || isRecord(tools)) {
      const cloned = cloneSafeJson(tools, 0);
      if (cloned.ok) model.tools = cloned.value;
    }
    out.push(model);
  }
  if (out.length === 0) throw new Error("Magpie supplied no usable models");
  return out;
}

function cleanGatewayUrl(value) {
  if (
    typeof value !== "string" ||
    !value ||
    value.length > MAX_URL ||
    value !== value.trim() ||
    /[\s\\?#\u0000-\u001f\u007f]/.test(value)
  ) {
    return "";
  }
  const match = LOOPBACK_URL_PATTERN.exec(value);
  if (!match) return "";
  if (match[2].startsWith("127.")) {
    const octets = match[2].split(".").map(Number);
    if (octets.length !== 4 || octets.some((part) => part < 0 || part > 255)) return "";
  }
  if (match[3] !== undefined) {
    const port = Number(match[3]);
    if (!Number.isSafeInteger(port) || port < 1 || port > 65535) return "";
  }
  return value;
}

function cleanGatewayKey(value) {
  if (
    typeof value !== "string" ||
    !value ||
    value.length > MAX_KEY ||
    value !== value.trim() ||
    /[\s\u0000-\u001f\u007f]/.test(value)
  ) {
    return "";
  }
  return value;
}

function selectedEffort(source, models) {
  let raw = own(source, "effort");
  if (raw === undefined) raw = own(own(source, "model"), "effort");
  const effort = cleanEffort(raw);
  if (!effort) return "";
  const model = own(source, "model");
  const id = own(model, "id");
  if (typeof id !== "string") return "";
  const selected = models.find((item) => item.id === id);
  return selected && selected.efforts.includes(effort) ? effort : "";
}

export const agent = {
  id: "openscience-enhanced",
  name: "SciNexus · 科研枢纽",
  icon: ICON,
  dir: "~/.config/openscience-enhanced",
  config: "~/.config/openscience-enhanced/magpie.json",
  format: "json",
  model: "defaultModel",
  effort: true,
  website: "https://github.com/Lenin19171107/scinexus-desktop",
  description:
    "Unofficial Magpie Agent plugin for SciNexus 0.4.0 and later; writes a loopback gateway, dedicated key, and model catalog locally.",
  descriptions: {
    zh: "喜鹊接入 SciNexus 科研枢纽 0.4.0 及以上的非官方 Agent 插件；仅在本机写入回环网关、专属密钥与模型目录。",
    en: "Unofficial Magpie Agent plugin for SciNexus 0.4.0 and later; writes a loopback gateway, dedicated key, and model catalog locally.",
  },
  notice:
    "未发现时请先安装并正常启动配套桌面端，再刷新 Agent 页（需要 SciNexus 科研枢纽 0.4.0+）；新对话使用此连接，旧对话保持不变。If not found, install and launch SciNexus Desktop first, then refresh the Agents page (SciNexus 0.4.0+ required); new conversations use this connection, existing conversations stay unchanged.",
};

// Magpie 0.1.7582 stores the selected effort itself and asks the gateway for it;
// connect only writes an optional effort when a host provides one for the selected model.
export function connect(input = {}) {
  const source = isRecord(input) ? input : {};
  const gateway = own(source, "gateway");
  if (!isRecord(gateway)) throw new Error("Magpie gateway is missing");
  const baseUrl = cleanGatewayUrl(own(gateway, "v1"));
  if (!baseUrl) throw new Error("Magpie gateway must use a loopback v1 URL");
  const apiKey = cleanGatewayKey(own(gateway, "key"));
  if (!apiKey) throw new Error("Magpie gateway key is missing or invalid");
  const models = cleanModels(own(source, "models"));
  const effort = selectedEffort(source, models);
  const result = { version: 1, protocol: "responses", baseUrl, apiKey, models };
  if (effort) result.effort = effort;
  return result;
}
