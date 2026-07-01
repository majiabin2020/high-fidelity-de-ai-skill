#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);

function valueFor(flag) {
  const index = args.indexOf(flag);
  if (index === -1) return undefined;
  return args[index + 1];
}

const help = args.includes("--help") || args.includes("-h");
const force = args.includes("--force") || args.includes("-f");
const targetRoot = path.resolve(valueFor("--dir") || valueFor("-d") || path.join(process.cwd(), "skills"));
const packageRoot = path.resolve(__dirname, "..");
const source = path.join(packageRoot, "skills", "high-fidelity-de-ai-skill");
const target = path.join(targetRoot, "high-fidelity-de-ai-skill");

if (help) {
  console.log(`高保真去除 AI 味 Skill 安装器

用法:
  npx github:majiabin2020/high-fidelity-de-ai-skill
  npx github:majiabin2020/high-fidelity-de-ai-skill -- --dir ./my-skills
  npx github:majiabin2020/high-fidelity-de-ai-skill -- --dir ./my-skills --force

默认安装到:
  ./skills/high-fidelity-de-ai-skill

参数:
  --dir, -d     指定安装目录
  --force, -f   覆盖已有 skill
  --help, -h    显示帮助
`);
  process.exit(0);
}

if (!fs.existsSync(source)) {
  console.error(`找不到 skill 源目录: ${source}`);
  process.exit(1);
}

if (fs.existsSync(target)) {
  if (!force) {
    console.error(`目标已存在: ${target}`);
    console.error("如需覆盖，请加 --force");
    process.exit(1);
  }
  fs.rmSync(target, { recursive: true, force: true });
}

fs.mkdirSync(targetRoot, { recursive: true });
fs.cpSync(source, target, { recursive: true });

console.log("安装完成:");
console.log(target);
console.log("");
console.log("下一步:");
console.log("1. 让你的 Agent 加载这个 skill 目录；或");
console.log(`2. 复制 ${path.join(target, "dist", "prompt.md")} 到任意通用大模型。`);
