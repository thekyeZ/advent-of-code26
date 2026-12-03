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
      // if (squareFound) return;
      // if (el == '#' && firstX == null) {
      //   // first corner
      //   firstX = elidx;
      //   firstY = ridx;
      //   corners[0] = true;
      // } else if (el == '#' && firstX !== null) {
      //   // width
      //   w = elidx - firstX
      // }
      //

      // (Y,X)
      let cornersCords: any[] = [];


      if (el == '#') {
        firstX = elidx;
        firstY = ridx;
        cornersCords[0] = [ridx, elidx];

        for (let i = elidx; i < row.length; i++) {
          if (row[i] === '#') {
            w = i - firstX;
            cornersCords[1] = [ridx, i];
          }
        }


      }


      let allCorners = false;

      // check other corners
      if (firstX !== null && w !== null && firstY !== null && cornersCords[0] && cornersCords[1]) {
        cornersCords[2] = [cornersCords[0][0] + w, cornersCords[0][1]];
        cornersCords[3] = [cornersCords[1][0] + w, cornersCords[1][0]];


        // allCorners = checkAllCorners(input, firstX, firstY, w);

        const allCorners = cornersCords.every(coords => {
          return checkCornerOnCoords(input, coords[0], coords[1])
        })


      }

      //
      // if (allCorners) {
      //   squareCnt++;
      //   squareFound = true;
      // } else if (corners.length == 4) {
      //   // squareFound = true; // not sure
      //   firstX = null;
      //   w = null;
      //   corners = [];
      // }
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

  if (input[y] && input[y][x]) {
    return input[y][x] === '#'
  }

  return false;
}


export default day03;
