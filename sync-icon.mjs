import { readFile, rename, unlink, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const MAX_ICON_BYTES = 1024 * 1024

export function iconDataUrl(bytes) {
  if (!Buffer.isBuffer(bytes) || bytes.length === 0) {
    throw new Error("icon.svg is empty")
  }
  if (bytes.length > MAX_ICON_BYTES) {
    throw new Error("icon.svg exceeds Magpie's 1 MB icon limit")
  }
  const text = bytes.toString("utf8").replace(/^\uFEFF/, "")
  if (
    !/^\s*(?:<\?xml[^>]*\?>\s*)?(?:<!--[\s\S]*?-->\s*)*(?:<!DOCTYPE[^>]*>\s*)?<svg(?:\s|>)/i.test(
      text,
    )
  ) {
    throw new Error("icon.svg does not contain an SVG document")
  }
  const dataUrl = `data:image/svg+xml;base64,${bytes.toString("base64")}`
  if (dataUrl.length > MAX_ICON_BYTES) {
    throw new Error("embedded icon exceeds Magpie's 1 MB icon limit")
  }
  return dataUrl
}

async function writeAtomic(file, text) {
  const temporary = `${file}.${process.pid}.${Date.now()}.tmp`
  try {
    await writeFile(temporary, text, "utf8")
    await rename(temporary, file)
  } catch (error) {
    await unlink(temporary).catch(() => {})
    throw error
  }
}

export async function syncIcon(rootDir = ROOT) {
  const root = path.resolve(rootDir)
  const iconPath = path.join(root, "icon.svg")
  const packagePath = path.join(root, "package.json")
  const agentPath = path.join(root, "openscience-enhanced.agent.js")
  const iconBytes = await readFile(iconPath)
  const dataUrl = iconDataUrl(iconBytes)

  let pkg
  try {
    pkg = JSON.parse(await readFile(packagePath, "utf8"))
  } catch (error) {
    throw new Error(`Cannot read package.json: ${error instanceof Error ? error.message : String(error)}`)
  }
  if (
    !pkg ||
    typeof pkg !== "object" ||
    Array.isArray(pkg) ||
    !pkg.magpie ||
    typeof pkg.magpie !== "object" ||
    Array.isArray(pkg.magpie)
  ) {
    throw new Error("package.json has no magpie object")
  }
  pkg.magpie.icon = dataUrl

  const agentText = await readFile(agentPath, "utf8")
  const pattern = /^const ICON = "[^"\r\n]*";$/m
  if (!pattern.test(agentText)) {
    throw new Error("openscience-enhanced.agent.js has no single-line ICON constant")
  }
  const nextAgentText = agentText.replace(
    pattern,
    () => `const ICON = ${JSON.stringify(dataUrl)};`,
  )
  const nextPackageText = `${JSON.stringify(pkg, null, 2)}\n`

  await writeAtomic(packagePath, nextPackageText)
  await writeAtomic(agentPath, nextAgentText)
  return { bytes: iconBytes.length, dataUrlLength: dataUrl.length }
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : ""
if (invokedPath === fileURLToPath(import.meta.url)) {
  try {
    const result = await syncIcon(ROOT)
    console.log(
      `Synced icon.svg (${result.bytes} bytes) into package.json and openscience-enhanced.agent.js`,
    )
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 1
  }
}
