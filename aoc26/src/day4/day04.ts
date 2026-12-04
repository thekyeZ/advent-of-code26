// @ts-ignore
import {readFileSync} from "node:fs";

const raw = readFileSync(new URL("./input-test.txt", import.meta.url), "utf-8").trim();
const lines = raw.split(/\r?\n/);

// console.log(lines)

// https://adventofcode.com/2026/day/4
function day04(input: string[] = []): number {
    if (!input.length) input = lines;
    let result: number = -1;

    // Dla uproszczenia narazie dla jednego elementu
    const tmpFirstEl = input[0].split('');
    const requiredLength = tmpFirstEl.length;

    let patternBeggingIdx = 1;

    // znajdz pierwszy znak który nie jest ?
    for (let i = 0; i < tmpFirstEl.length; i++) {
        if (tmpFirstEl[i] !== '?') {
            patternBeggingIdx = i;
            i = tmpFirstEl.length;
        }
    }

    // let barCodeCopy = [...tmpFirstEl];
    // delete barCodeCopy[patternBeggingIdx];
    // barCodeCopy = barCodeCopy.filter((e) => e)

    // console.log("barcodecopy", barCodeCopy)

    let patternEndIdx = -1;

    //znajdz następny po nim
    for (let i = patternBeggingIdx + 1; i < tmpFirstEl.length; i++) {
        if (tmpFirstEl[i] !== '?' && tmpFirstEl[i] == tmpFirstEl[patternBeggingIdx]) {
            patternEndIdx = i;
            i = tmpFirstEl.length;
        }
    }


    let arr = [];
    let pattern = tmpFirstEl.slice(patternBeggingIdx, patternEndIdx).join('');

    console.log(pattern);
    for (let i = 0; i <= requiredLength; i++) {

    }


    return result;
}

export default day04;
