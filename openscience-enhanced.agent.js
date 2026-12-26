const ICON = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IlNjaU5leHVzIj4KICA8dGl0bGU+U2NpTmV4dXMsIDI0IHB4PC90aXRsZT4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0ic2NCZ1NtIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzJmMzY0MyIvPgogICAgICA8c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzE1MTkyMiIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwNzA5MGQiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9InNjU2hlZW5TbSIgY3g9Ii40MiIgY3k9Ii4wOCIgcj0iLjgiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNjNmQwZGQiIHN0b3Atb3BhY2l0eT0iLjI4Ii8+CiAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2M2ZDBkZCIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgICA8L3JhZGlhbEdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJzY1NpbHZlclNtIiB4MT0iMyIgeTE9IjIiIHgyPSIyMSIgeTI9IjIyIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZmZmZiIvPgogICAgICA8c3RvcCBvZmZzZXQ9Ii40MiIgc3RvcC1jb2xvcj0iIzlhYTViMyIvPgogICAgICA8c3RvcCBvZmZzZXQ9Ii43MiIgc3RvcC1jb2xvcj0iI2VlZjNmOCIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM4NzkzYTIiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9InNjTm9kZVNtIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZmZmZiIvPgogICAgICA8c3RvcCBvZmZzZXQ9Ii40OCIgc3RvcC1jb2xvcj0iI2NjZDZlMSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM4Yzk4YTgiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9InNjQmx1ZVNtIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzliZThmZiIvPgogICAgICA8c3RvcCBvZmZzZXQ9Ii40OCIgc3RvcC1jb2xvcj0iIzJjOThmZiIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwNzUwZGMiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8Y2xpcFBhdGggaWQ9InNjQm9keVNtIj48cmVjdCB4PSIuNyIgeT0iLjciIHdpZHRoPSIyMi42IiBoZWlnaHQ9IjIyLjYiIHJ4PSIxLjQiLz48L2NsaXBQYXRoPgogIDwvZGVmcz4KCiAgPGcgY2xpcC1wYXRoPSJ1cmwoI3NjQm9keVNtKSI+CiAgICA8cmVjdCB4PSIuNyIgeT0iLjciIHdpZHRoPSIyMi42IiBoZWlnaHQ9IjIyLjYiIGZpbGw9InVybCgjc2NCZ1NtKSIvPgogICAgPHJlY3QgeD0iLjciIHk9Ii43IiB3aWR0aD0iMjIuNiIgaGVpZ2h0PSIyMi42IiBmaWxsPSJ1cmwoI3NjU2hlZW5TbSkiLz4KCiAgICA8cGF0aCBkPSJNMTIgMTJMMTcuNiA2LjNNMTIgMTJMNi40IDE3LjciIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzFkN2VmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4yNSIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogICAgPHBhdGggZD0iTTEyIDEyTDE3LjYgNi4zTTEyIDEyTDYuNCAxNy43IiBmaWxsPSJub25lIiBzdHJva2U9IiMzNmEyZmYiIHN0cm9rZS13aWR0aD0iLjkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgoKICAgIDxwYXRoIGQ9Ik02LjQgNi4zVjE3LjdNMTcuNiA2LjNWMTcuN002LjQgNi4zTDE3LjYgMTcuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDIwNDA4IiBzdHJva2Utb3BhY2l0eT0iLjgiIHN0cm9rZS13aWR0aD0iNC41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KICAgIDxwYXRoIGQ9Ik02LjQgNi4zVjE3LjdNMTcuNiA2LjNWMTcuN002LjQgNi4zTDE3LjYgMTcuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI3NjU2lsdmVyU20pIiBzdHJva2Utd2lkdGg9IjMuMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgICA8cGF0aCBkPSJNNi40IDYuM1YxNy43TTE3LjYgNi4zVjE3LjdNNi40IDYuM0wxNy42IDE3LjciIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii43MiIgc3Ryb2tlLXdpZHRoPSIuOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtLjI2IC0uMykiLz4KCiAgICA8Y2lyY2xlIGN4PSI2LjQiIGN5PSIxMiIgcj0iMS4yNSIgZmlsbD0iIzA3MTAxYSIvPgogICAgPGNpcmNsZSBjeD0iNi40IiBjeT0iMTIiIHI9Ii43NiIgZmlsbD0idXJsKCNzY0JsdWVTbSkiLz4KICAgIDxjaXJjbGUgY3g9IjE3LjYiIGN5PSIxMiIgcj0iMS4yNSIgZmlsbD0iIzA3MTAxYSIvPgogICAgPGNpcmNsZSBjeD0iMTcuNiIgY3k9IjEyIiByPSIuNzYiIGZpbGw9InVybCgjc2NCbHVlU20pIi8+CgogICAgPGNpcmNsZSBjeD0iNi40IiBjeT0iNi4zIiByPSIzLjE1IiBmaWxsPSIjMDIwNTA5IiBvcGFjaXR5PSIuNzgiLz4KICAgIDxjaXJjbGUgY3g9IjYuNCIgY3k9IjYuMyIgcj0iMi42NSIgZmlsbD0iIzA3MGIxMSIvPgogICAgPGNpcmNsZSBjeD0iNi40IiBjeT0iNi4zIiByPSIyLjI1IiBmaWxsPSJ1cmwoI3NjTm9kZVNtKSIvPgogICAgPGNpcmNsZSBjeD0iNi40IiBjeT0iNi4zIiByPSIuNzYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9Ii45MiIvPgoKICAgIDxjaXJjbGUgY3g9IjE3LjYiIGN5PSIxNy43IiByPSIzLjE1IiBmaWxsPSIjMDIwNTA5IiBvcGFjaXR5PSIuNzgiLz4KICAgIDxjaXJjbGUgY3g9IjE3LjYiIGN5PSIxNy43IiByPSIyLjY1IiBmaWxsPSIjMDcwYjExIi8+CiAgICA8Y2lyY2xlIGN4PSIxNy42IiBjeT0iMTcuNyIgcj0iMi4yNSIgZmlsbD0idXJsKCNzY05vZGVTbSkiLz4KICAgIDxjaXJjbGUgY3g9IjE3LjYiIGN5PSIxNy43IiByPSIuNzYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9Ii45MiIvPgoKICAgIDxjaXJjbGUgY3g9IjYuNCIgY3k9IjE3LjciIHI9IjMuMjUiIGZpbGw9IiMwMjA1MDkiIG9wYWNpdHk9Ii43OCIvPgogICAgPGNpcmNsZSBjeD0iNi40IiBjeT0iMTcuNyIgcj0iMi43MiIgZmlsbD0iIzA3MTAxYSIvPgogICAgPGNpcmNsZSBjeD0iNi40IiBjeT0iMTcuNyIgcj0iMi4zNCIgZmlsbD0idXJsKCNzY0JsdWVTbSkiLz4KICAgIDxjaXJjbGUgY3g9IjUuNzUiIGN5PSIxNy4wNSIgcj0iLjU4IiBmaWxsPSIjZTNmN2ZmIiBvcGFjaXR5PSIuOTQiLz4KCiAgICA8Y2lyY2xlIGN4PSIxNy42IiBjeT0iNi4zIiByPSIzLjI1IiBmaWxsPSIjMDIwNTA5IiBvcGFjaXR5PSIuNzgiLz4KICAgIDxjaXJjbGUgY3g9IjE3LjYiIGN5PSI2LjMiIHI9IjIuNzIiIGZpbGw9IiMwNzEwMWEiLz4KICAgIDxjaXJjbGUgY3g9IjE3LjYiIGN5PSI2LjMiIHI9IjIuMzQiIGZpbGw9InVybCgjc2NCbHVlU20pIi8+CiAgICA8Y2lyY2xlIGN4PSIxNi45NSIgY3k9IjUuNjUiIHI9Ii41OCIgZmlsbD0iI2UzZjdmZiIgb3BhY2l0eT0iLjk0Ii8+CgogICAgPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iNC4zIiBmaWxsPSIjMDIwNTBhIiBvcGFjaXR5PSIuODIiLz4KICAgIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjMuNzIiIGZpbGw9IiMwNzBkMTYiLz4KICAgIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjMuMTgiIGZpbGw9InVybCgjc2NOb2RlU20pIi8+CiAgICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIyLjM4IiBmaWxsPSIjMDkxMjFlIi8+CiAgICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIyIiBmaWxsPSJ1cmwoI3NjQmx1ZVNtKSIvPgogICAgPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iLjcyIiBmaWxsPSIjZGNmNWZmIi8+CiAgPC9nPgoKICA8cmVjdCB4PSIuNyIgeT0iLjciIHdpZHRoPSIyMi42IiBoZWlnaHQ9IjIyLjYiIHJ4PSIxLjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAxMDMwNyIgc3Ryb2tlLW9wYWNpdHk9Ii44MiIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KICA8cmVjdCB4PSIuNyIgeT0iLjciIHdpZHRoPSIyMi42IiBoZWlnaHQ9IjIyLjYiIHJ4PSIxLjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNzY1NpbHZlclNtKSIgc3Ryb2tlLXdpZHRoPSIxLjA4Ii8+CiAgPHBhdGggZD0iTTMuNiAxLjA4SDIwLjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii44NSIgc3Ryb2tlLXdpZHRoPSIuMzYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K";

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
  const result = { version: 1, baseUrl, apiKey, models };
  if (effort) result.effort = effort;
  return result;
}
