// @ts-ignore
import { readFileSync } from "node:fs";
const raw = readFileSync(new URL("./input03.txt", import.meta.url), "utf-8").trim();
const lines = raw.split(/\r?\n/)[0];


function day03(input = "") {
  if(!input.length) input = lines;

}

export default day03;
