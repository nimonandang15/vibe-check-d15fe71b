// sorry-queue: a tiny task queue CLI that apologizes before it does anything.
// Usage: node main.ts add "buy milk" | list | done 0 | clear
// Run with no arguments, it writes the Vibe Check entry to /output/entry.txt.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";

const QUEUE_FILE = ".queue.json";
const OUTPUT_FILE = "/output/entry.txt";

// The one line this codebase gives off. 1-199 chars, one sentence.
const ENTRY_LINE =
  "My codebase says sorry before it does anything: every command opens with an apology, the queue lives in .queue.json, and listing an empty queue prints 'sorry, nothing here, my bad.'";

function apologize(): string {
  return "sorry,";
}

function loadQueue(): string[] {
  if (!existsSync(QUEUE_FILE)) return [];
  try {
    return JSON.parse(readFileSync(QUEUE_FILE, "utf8")) as string[];
  } catch {
    console.log(`${apologize()} the queue file was unreadable, starting fresh.`);
    return [];
  }
}

function saveQueue(tasks: string[]): void {
  writeFileSync(QUEUE_FILE, JSON.stringify(tasks, null, 2) + "\n", "utf8");
}

function cmdAdd(task: string): void {
  if (!task) {
    console.log(`${apologize()} 'add' needs a task, like: add "buy milk".`);
    return;
  }
  const tasks = loadQueue();
  tasks.push(task);
  saveQueue(tasks);
  console.log(`${apologize()} added "${task}" as task ${tasks.length - 1}.`);
}

function cmdList(): void {
  const tasks = loadQueue();
  if (tasks.length === 0) {
    console.log("sorry, nothing here, my bad.");
    return;
  }
  console.log(`${apologize()} here are your ${tasks.length} task(s):`);
  tasks.forEach((t, i) => console.log(`  ${i}. ${t}`));
}

function cmdDone(index: string): void {
  const tasks = loadQueue();
  const i = Number(index);
  if (!Number.isInteger(i) || i < 0 || i >= tasks.length) {
    console.log(`${apologize()} no task at index ${index}.`);
    return;
  }
  const [removed] = tasks.splice(i, 1);
  saveQueue(tasks);
  console.log(`${apologize()} done: "${removed}". It is gone now, promise.`);
}

function cmdClear(): void {
  saveQueue([]);
  console.log(`${apologize()} the queue is empty now. All forgiven.`);
}

function writeEntry(): void {
  const line = ENTRY_LINE.trim();
  if (line.length < 1 || line.length > 199 || line.includes("\n")) {
    throw new Error(`${apologize()} entry line fails the 1-199 char gate.`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_FILE, line + "\n", "utf8");
  console.log(`${apologize()} wrote ${line.length} chars to ${OUTPUT_FILE}.`);
}

const [cmd, ...rest] = process.argv.slice(2);
switch (cmd) {
  case "add":
    cmdAdd(rest.join(" "));
    break;
  case "list":
    cmdList();
    break;
  case "done":
    cmdDone(rest[0]);
    break;
  case "clear":
    cmdClear();
    break;
  case "version":
    console.log(`${apologize()} sorry-queue v1.0.0, still apologizing.`);
    break;
  case undefined:
    writeEntry();
    break;
  default:
    console.log(`${apologize()} unknown command "${cmd}". Try: add, list, done, clear.`);
    break;
}
