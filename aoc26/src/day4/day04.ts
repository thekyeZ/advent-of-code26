// @ts-ignore
import {readFileSync} from "node:fs";

const raw = readFileSync(new URL("./input-test.txt", import.meta.url), "utf-8").trim();
const lines = raw.split(/\r?\n/);

// console.log(lines)

// https://adventofcode.com/2026/day/4
function day04(input: string[] = []): number {
    if (!input.length) input = lines;
    let result: number = -1;





    return result;
}

export default day04;
