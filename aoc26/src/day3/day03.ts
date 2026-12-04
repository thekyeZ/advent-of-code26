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


    row.forEach((el, elidx) => {
      // (Y,X)
      let startY = null;
      let startX = null;

      let cornersCords: any[] = [];
      const maxW = row.length - 1;
      if (el !== '#') return;
      if (el == '#') {
        startX = elidx;
        startY = ridx;

        for (let w = elidx; w < row.length; w++) {
          const arr = [[startY, startX]]
          if (w !== 0 && elidx + 1 < maxW) {
            arr.push([startY, startX + w], [startY + w, startX], [startY + w, startX + w])
          }
          if (arr.length > 1) {

            cornersCords.push(arr)
          }
        }


        console.log(cornersCords);

        cornersCords.forEach(coords => {
          if (checkSquare(input, coords)) {
            squareCnt++;
          }
        })

        cornersCords = [];
      }

      // check other corners
      if (firstX !== null && w !== null && w !== 0 && firstY !== null && cornersCords[0] && cornersCords[1]) {

        // checkSquare(cornersCords)


        // allCorners = checkAllCorners(input, firstX, firstY, w);
      }

    })
  })


  // console.log(
  //     checkAllCorners(input, 2, 3, 1)
  // )


  return squareCnt
}

// Problem występuje wtedy kiedy następny kwadrat zacyzna się w tym samym miejscu co kończy się pierwszy (w)
// Wyciągnąć metode do sprawdzania narożników do metody i użyć ponownie dla nieudanego sprawdzania wszystkich narożników
function checkAllCorners(input: string[], startX: number, startY: number, width: number): boolean {
  let allCorrectPositions = true;
  // (Y, X)
  //first corner
  if (input[startY][startX] != '#') allCorrectPositions = false;

  //second corner
  if (!input[startX + width] || input[startY][startX + width] != '#') allCorrectPositions = false;

  //third corner
  if (!input[startY + width] || input[startY + width][startX] != '#') allCorrectPositions = false;

  //fourth corner
  if (!input[startY + width] || !input[startY + width][startX + width] || input[startY + width][startX + width] !== '#') allCorrectPositions = false

  // Return if all are on correct postion
  return allCorrectPositions;
}

function checkCornerOnCoords(input: string[], y: number, x: number): boolean {
  const rowRaw = input[y];

  if (rowRaw) {
    const row = rowRaw.split('');
    return row[x] === '#';
  }

  return false;
}


function checkSquare(input: string[], coords: [number, number][]) {
  // console.log(coords)
  const res = coords.every(pair => {
    return checkCornerOnCoords(input, pair[0], pair[1]);
  })

  return res
}

export default day03;
