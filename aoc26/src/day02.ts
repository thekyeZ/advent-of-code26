

function run02(input = "rybryb") {
  // console.log("dup1a");
  // console.log(input)

  const program = input.split("");
  const waypoints = "roygbv".split("");


  const newProgram = rearange(program, waypoints);
  return newProgram;


  let distance = 0;
  let index = 0;
  program.forEach((programStep) => {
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

  console.log(distance);
}


function calculateDistances(program: string[], waypoints: string[], startFrom: number): number[] {
  let distances: number[] = [];
  let distance = 0;
  let index = 0;


  for(let i= startFrom ; i < program.length; i++) {
    distance = 0;
    index = 0;

    const lookingFor = program[i]; // r/y/b/r/y/b
    let waypointFound = false;

    while (!waypointFound) {
      index++;
      if (index >= waypoints.length) {
        index = 0;
      }
      distance++;

      if (waypoints[index] == lookingFor) {
        waypointFound = true;
        distances.push(distance)
      }

    }

  }

  return distances
}



function rearange(program: string[], waypoints:  string[]) {
  let maxDistance = 0;
  let newProgram: string[] = []
  let startPosition = 0


 console.log( "1", calculateDistances('rybryb'.split(''), waypoints, 0) ); // 6
 console.log( "2", calculateDistances('rrybyb'.split(''), waypoints, 1) ); // 6
 console.log( "3", calculateDistances('rrbyyb'.split(''), waypoints, 2) ); // 4
 console.log( "4", calculateDistances('rrbbyy'.split(''), waypoints, 3) ); // 4
 console.log( "5", calculateDistances('rrbbyy'.split(''), waypoints, 4) ); // 4
 console.log( "6", calculateDistances('rrbbyy'.split(''), waypoints, 5) ); // 4



  // for(let i = startPosition; i < program.length; i++) {
  //
  //
  //
  //
  //
  //
  // }




  return newProgram;
}


export default run02;
