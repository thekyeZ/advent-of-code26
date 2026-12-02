// @ts-ignore
import { readFileSync } from "node:fs";
const raw = readFileSync(new URL("./input02.txt", import.meta.url), "utf-8").trim();
const lines = raw.split(/\r?\n/)[0];

function day02(input = "") {
  if(!input.length) input = lines;

  const program = input.split("");
  const waypoints = "roygbv".split("");


  const newProgram = sortProgram(program);
  console.log("newProgram", newProgram)



  let distance = 0;
  let index = 0;
  newProgram.forEach((programStep) => {
    let waypointFound = false;

    while (!waypointFound) {
      index++;
      if (index >= waypoints.length) {
        index = 0;
      }

      if (waypoints[index] == programStep) {
        waypointFound = true;
      }

      distance++;
    }
  });

  // console.log(distance);
  return distance
}


function sortProgram(program: string[]): string[] {
  let result: string[] = []

  const r = program.filter(e => e == 'r')
  const v = program.filter(e => e == 'v')
  const b = program.filter(e => e == 'b')
  const g = program.filter(e => e == 'g')
  const y = program.filter(e => e == 'y')
  const o = program.filter(e => e == 'o')

  result = [...r, ...v, ...b, ...g, ...y, ...o];

  return result;
}



export default day02;
