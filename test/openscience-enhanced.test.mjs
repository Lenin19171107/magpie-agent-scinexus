import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import test from "node:test"
import * as pluginModule from "../openscience-enhanced.agent.js"
import { syncIcon } from "../sync-icon.mjs"

const { agent, connect } = pluginModule
const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"))
const iconSource = readFileSync(new URL("../icon.svg", import.meta.url))
const expectedIcon = `data:image/svg+xml;base64,${iconSource.toString("base64")}`
const gateway = {
  url: "http://127.0.0.1:3425",
  v1: "http://127.0.0.1:3425/v1",
  key: "synthetic-scinexus-key",
}
const models = [
  {
    id: "openai/gpt-5.4",
    name: "GPT-5.4 · OpenAI",
    context: 400000,
    output: 128000,
    images: true,
    efforts: ["low", "medium", "high"],
    native_endpoints: ["/v1/chat/completions", "/v1/responses"],
    pricing: {
      prompt: "0.00000125",
      completion: "0.00001",
      input_cache_read: "0.000000125",
      extra: "9",
    },
    tools: { function_calling: true, names: ["search"] },
    secret: "must-not-be-written",
    headers: { authorization: "Bearer must-not-be-written" },
  },
  {
    id: "anthropic/claude-sonnet-4.5",
    name: "Claude Sonnet 4.5",
    context: 200000,
    output: 64000,
    images: false,
    efforts: ["high", "max"],
  },
]
const expectedModels = [
  {
    id: "openai/gpt-5.4",
    name: "GPT-5.4 · OpenAI",
    context: 400000,
    output: 128000,
    images: true,
    efforts: ["low", "medium", "high"],
    native_endpoints: ["/v1/chat/completions", "/v1/responses"],
    pricing: {
      prompt: "0.00000125",
      completion: "0.00001",
      input_cache_read: "0.000000125",
    },
    tools: { function_calling: true, names: ["search"] },
  },
  {
    id: "anthropic/claude-sonnet-4.5",
    name: "Claude Sonnet 4.5",
    context: 200000,
    output: 64000,
    images: false,
    efforts: ["high", "max"],
  },
]

function deepFreeze(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value)
    for (const key of Object.keys(value)) deepFreeze(value[key])
  }
  return value
}

test("publishes SciNexus metadata with bilingual summaries, GitHub links, and no dependencies", () => {
  assert.equal(pkg.name, "magpie-agent-scinexus")
  assert.equal(pkg.version, "0.2.2")
  assert.match(pkg.description, /SciNexus/)
  assert.equal(pkg.license, "Apache-2.0")
  assert.equal(pkg.type, "module")
  assert.equal(pkg.main, undefined)
  assert.equal(pkg.exports, undefined)
  assert.equal(pkg.dependencies, undefined)
  assert.equal(pkg.devDependencies, undefined)
  assert.equal(pkg.scripts.preinstall, undefined)
  assert.equal(pkg.scripts.postinstall, undefined)
  assert.equal(pkg.magpie.agent, "./openscience-enhanced.agent.js")
  assert.equal(pkg.magpie.name, "SciNexus · 科研枢纽")
  assert.equal(pkg.magpie.name, agent.name)
  assert.match(pkg.magpie.summary.zh, /SciNexus 科研枢纽/)
  assert.match(pkg.magpie.summary.en, /SciNexus/)
  assert.ok(Buffer.byteLength(pkg.magpie.summary.zh, "utf8") <= 300)
  assert.ok(Buffer.byteLength(pkg.magpie.summary.en, "utf8") <= 300)
  assert.equal(pkg.homepage, "https://github.com/Lenin19171107/scinexus-desktop")
  assert.equal(
    pkg.repository.url,
    "git+https://github.com/Lenin19171107/magpie-agent-scinexus.git",
  )
  assert.equal(
    pkg.bugs.url,
    "https://github.com/Lenin19171107/magpie-agent-scinexus/issues",
  )
  for (const keyword of ["magpie", "magpie-plugin", "magpie-agent", "scinexus", "ai-agent", "windows"]) {
    assert.ok(pkg.keywords.includes(keyword))
  }
  assert.equal(pkg.keywords.includes("openscience"), false)
  assert.doesNotMatch(
    [pkg.description, pkg.magpie.name, pkg.magpie.summary.zh, pkg.magpie.summary.en].join("\n"),
    /OpenScience|增强版/,
  )
})

test("embeds the delivered SVG as a data URL for both the plugin card and the Agent row", () => {
  assert.equal(pkg.magpie.icon, expectedIcon)
  assert.equal(agent.icon, expectedIcon)
  assert.ok(agent.icon.startsWith("data:image/svg+xml;base64,"))
  assert.ok(agent.icon.length < 1024 * 1024)
  const decoded = Buffer.from(agent.icon.slice(agent.icon.indexOf(",") + 1), "base64").toString("utf8")
  assert.match(decoded, /^<svg[\s>]/)
  assert.equal(decoded, iconSource.toString("utf8"))
})

test("declares the SciNexus Agent, legacy compatibility paths, and first-install guidance", () => {
  assert.deepEqual(Object.keys(pluginModule).sort(), ["agent", "connect"])
  assert.equal(agent.id, "openscience-enhanced")
  assert.equal(agent.name, "SciNexus · 科研枢纽")
  assert.equal(agent.dir, "~/.config/openscience-enhanced")
  assert.equal(agent.config, "~/.config/openscience-enhanced/magpie.json")
  assert.equal(agent.format, "json")
  assert.equal(agent.model, "defaultModel")
  assert.equal(agent.effort, true)
  assert.equal(agent.website, "https://github.com/Lenin19171107/scinexus-desktop")
  assert.match(agent.description, /SciNexus 0\.4\.0/)
  assert.match(agent.descriptions.zh, /SciNexus 科研枢纽 0\.4\.0/)
  assert.match(agent.descriptions.en, /SciNexus 0\.4\.0/)
  for (const text of [agent.description, agent.descriptions.zh, agent.descriptions.en]) {
    assert.ok(Buffer.byteLength(text, "utf8") <= 300)
  }
  assert.equal(agent.library, undefined)
  assert.equal(agent.launch, undefined)
  assert.equal(agent.bin, undefined)
  assert.match(agent.notice, /未发现/)
  assert.match(agent.notice, /先安装并正常启动/)
  assert.match(agent.notice, /刷新 Agent 页/)
  assert.match(agent.notice, /not found/i)
  assert.match(agent.notice, /install and launch/i)
  assert.match(agent.notice, /refresh the Agents page/i)
  assert.match(agent.notice, /新对话使用此连接/)
  assert.match(agent.notice, /new conversations use this connection/i)
  assert.doesNotMatch(
    [agent.name, agent.website, agent.description, agent.descriptions.zh, agent.descriptions.en, agent.notice].join("\n"),
    /OpenScience|增强版/,
  )
})

test("keeps the Agent module self-contained for Magpie's moejs runtime", () => {
  const source = readFileSync(new URL("../openscience-enhanced.agent.js", import.meta.url), "utf8")
  assert.doesNotMatch(source, /\bimport\s/)
  assert.doesNotMatch(source, /\brequire\s*\(/)
  assert.doesNotMatch(source, /\bfetch\s*\(/)
  assert.doesNotMatch(source, /\bprocess\./)
  assert.doesNotMatch(source, /\bBuffer\b/)
  assert.match(source, /export const agent = \{/)
  assert.match(source, /export function connect\(/)

  const syncSource = readFileSync(new URL("../sync-icon.mjs", import.meta.url), "utf8")
  const imports = [...syncSource.matchAll(/\bfrom\s+["']([^"']+)["']/g)].map((match) => match[1])
  assert.ok(imports.length > 0)
  assert.ok(imports.every((name) => name.startsWith("node:")))
  assert.doesNotMatch(syncSource, /\brequire\s*\(/)
})

test("sync-icon embeds a replacement SVG into package.json and the Agent module", async (t) => {
  const dir = await mkdtemp(path.join(tmpdir(), "scinexus-icon-"))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><rect width="8" height="8"/></svg>\n'
  await writeFile(path.join(dir, "icon.svg"), svg)
  await writeFile(
    path.join(dir, "package.json"),
    `${JSON.stringify({ name: "fixture", magpie: { icon: "old" } }, null, 2)}\n`,
  )
  await writeFile(
    path.join(dir, "openscience-enhanced.agent.js"),
    'const ICON = "old";\nexport const agent = { icon: ICON };\n',
  )

  const result = await syncIcon(dir)
  const expected = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`
  const updatedPackage = JSON.parse(await readFile(path.join(dir, "package.json"), "utf8"))
  const updatedAgent = await readFile(path.join(dir, "openscience-enhanced.agent.js"), "utf8")

  assert.equal(updatedPackage.magpie.icon, expected)
  assert.ok(updatedAgent.includes(`const ICON = ${JSON.stringify(expected)};`))
  assert.equal(result.bytes, Buffer.byteLength(svg))
})

test("connect emits the version 1 loopback contract and strips untrusted model fields", () => {
  const input = { gateway, models, model: models[0], effort: "high" }
  const before = JSON.stringify(input)
  const result = connect(deepFreeze(input))
  assert.equal(JSON.stringify(input), before)
  assert.deepEqual(result, {
    version: 1,
    baseUrl: gateway.v1,
    apiKey: gateway.key,
    protocol: "responses",
    models: expectedModels,
    effort: "high",
  })
  assert.deepEqual(Object.keys(result).sort(), ["apiKey", "baseUrl", "effort", "models", "protocol", "version"])
  assert.equal(Object.hasOwn(result, "defaultModel"), false)
})

test("connect writes effort only when a supplied level is offered by the selected model", () => {
  const withoutEffort = connect({ gateway, models, model: models[0] })
  assert.equal(Object.hasOwn(withoutEffort, "effort"), false)

  const unsupported = connect({ gateway, models, model: models[0], effort: "max" })
  assert.equal(Object.hasOwn(unsupported, "effort"), false)

  const modelSupplied = connect({
    gateway,
    models,
    model: { ...models[1], effort: "MAX" },
  })
  assert.equal(modelSupplied.effort, "max")

  const invalid = connect({ gateway, models, model: models[0], effort: "high level" })
  assert.equal(Object.hasOwn(invalid, "effort"), false)
})

test("accepts only credential-free HTTP(S) loopback gateway URLs", () => {
  for (const v1 of [
    "http://127.0.0.1:3425/v1",
    "http://localhost:3425/v1",
    "http://[::1]:3425/v1",
    "https://127.8.9.10:443/v1/",
  ]) {
    const result = connect({ gateway: { ...gateway, v1 }, models, model: models[0] })
    assert.equal(result.baseUrl, v1)
  }

  for (const v1 of [
    "",
    "http://192.168.1.2:3425/v1",
    "http://example.com/v1",
    "http://0.0.0.0:3425/v1",
    "http://127.0.0.1.evil.test/v1",
    "http://user:pass@127.0.0.1:3425/v1",
    "http://127.0.0.1:3425/v1?x=1",
    "http://127.0.0.1:3425/v1#frag",
    "http://127.0.0.1:3425\\v1",
    "http://127.0.0.1:0/v1",
    "http://127.0.0.1:99999/v1",
    "ftp://127.0.0.1/v1",
  ]) {
    assert.throws(
      () => connect({ gateway: { ...gateway, v1 }, models, model: models[0] }),
      /loopback/,
      v1,
    )
  }
})

test("rejects missing credentials and catalogs with no usable model", () => {
  assert.throws(() => connect(), /gateway/)
  assert.throws(() => connect({ models }), /gateway/)
  assert.throws(() => connect({ gateway: { ...gateway, key: "" }, models }), /key/)
  assert.throws(() => connect({ gateway: { ...gateway, key: "key with space" }, models }), /key/)
  assert.throws(() => connect({ gateway: { ...gateway, key: ` ${gateway.key}` }, models }), /key/)
  assert.throws(() => connect({ gateway, models: "not-a-list" }), /array/)
  assert.throws(() => connect({ gateway, models: [] }), /no usable models/)
  assert.throws(
    () => connect({ gateway, models: [{ name: "missing id" }, { id: " bad" }] }),
    /no usable models/,
  )
})

test("sanitizes model capabilities, defaults, pricing, endpoints, and tools", () => {
  const inputModels = [
    {
      id: "vendor/a",
      name: "  A\u0000  model  ",
      context: 1000,
      output: -1,
      images: "yes",
      efforts: ["High", "high", "extra_high", "bad value"],
      native_endpoints: [
        "/v1/chat/completions",
        "/v1/chat/completions",
        "https://bad",
        "//bad",
        "/bad path",
      ],
      pricing: {
        prompt: "0",
        completion: "0.00001",
        input_cache_write: "1e-6",
        extra: "1",
      },
      tools: { ok: true },
      secret: "drop-me",
    },
    { id: "vendor/a", name: "Duplicate" },
    { id: " bad", name: "leading whitespace" },
    {
      id: "vendor/b",
      name: "",
      context: 1.5,
      output: 2000,
      images: false,
      efforts: "high",
      tools: 42,
    },
    { id: "vendor/c", name: "C", tools: JSON.parse('{"__proto__":{"polluted":true},"safe":["x",1]}') },
    { id: "vendor/d", name: "D", tools: ["one", true] },
    null,
    "vendor/e",
  ]
  const result = connect({ gateway, models: inputModels, model: inputModels[0] })
  assert.deepEqual(result.models, [
    {
      id: "vendor/a",
      name: "A model",
      context: 1000,
      output: 0,
      images: false,
      efforts: ["high", "extra_high"],
      native_endpoints: ["/v1/chat/completions"],
      pricing: { prompt: "0", completion: "0.00001" },
      tools: { ok: true },
    },
    {
      id: "vendor/b",
      name: "vendor/b",
      context: 0,
      output: 2000,
      images: false,
      efforts: [],
    },
    {
      id: "vendor/c",
      name: "C",
      context: 0,
      output: 0,
      images: false,
      efforts: [],
    },
    {
      id: "vendor/d",
      name: "D",
      context: 0,
      output: 0,
      images: false,
      efforts: [],
      tools: ["one", true],
    },
  ])
  assert.equal({}.polluted, undefined)
})
