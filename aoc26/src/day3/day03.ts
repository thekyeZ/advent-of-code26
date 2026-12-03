// @ts-ignore
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./input03-test.txt", import.meta.url), "utf-8").trim();
const lines = raw.split(/\r?\n/);

// console.log(lines)

// https://adventofcode.com/2026/day/3
function day03(input: string[] = []) {
  if(!input.length) input = lines;
  let squareCnt = 0;

  //każdy wiersz
  input.map(row => row.split('')).forEach((row, ridx) => {
    console.log('row', row)
    let firstX: number | null = null
    let firstY: number | null = null
    let w: number | null = null
    let corners: boolean[] = [];
    let squareFound = false;

    row.forEach((el, elidx) => {
      if (squareFound) return;
      if (el == '#' && firstX == null) {
        // first corner
        firstX = elidx;
        firstY = ridx;
        corners[0] = true;
      } else if (el == '#' && firstX !== null) {
        // width
        w = elidx - firstX
      }
      // check other corners
      if (firstX !== null && w !== null && firstY !== null) {
        // console.log("w", w, ridx, ridx + w)
        let rdixw = firstX + w;

        if (input[firstY][rdixw]) {
          corners[1] = input[firstY][rdixw] == "#";
        } else {
          corners[1] = false
        }

        if (input[firstY + w]) {
          corners[2] = input[firstY + w][firstX] == "#";
        } else {
          corners[2] = false
        }

        if (input[rdixw] && input[rdixw][firstY + w]) {
          corners[3] = input[firstY + w][rdixw] == "#";
        } else {
          corners[3] = false
        }
      }

      const allCorners = corners.every((el) => el);


      if (allCorners && corners.length == 4) {
        squareCnt++;
        squareFound = true;
      } else if (corners.length == 4) {
        // squareFound = true; // not sure
        firstX = null;
        w = null;
        corners = [];
      }
      // console.log("corners", corners)

    })
    // console.log("w", w)
  })


  // console.log('result', squareCnt)

  return squareCnt
}

// Problem występuje wtedy kiedy następny kwadrat zacyzna się w tym samym miejscu co kończy się pierwszy (w)
// Wyciągnąć metode do sprawdzania narożników do metody i użyć ponownie dla nieudanego sprawdzania wszystkich narożników

function checkOther3Corners(startX, startY) {

}

export default day03;
