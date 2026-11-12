import { readFileSync } from "node:fs";
import { orderSteps, type Step } from "./pipeline.js";

export type OrderedStep = { position: number; id: string; type: string };

// Reads a pipeline JSON file and returns its steps in the order they would run.
// Runs nothing.
export function describePipeline(file: string): OrderedStep[] {
  const data = JSON.parse(readFileSync(file, "utf8")) as { steps?: Step[] };
  if (!Array.isArray(data.steps)) throw new Error('Pipeline file must have a "steps" list');
  const order = orderSteps(data.steps);
  const byId = new Map(data.steps.map((s) => [s.id, s]));
  return order.map((id, i) => ({ position: i + 1, id, type: String(byId.get(id)?.type ?? "") }));
}
