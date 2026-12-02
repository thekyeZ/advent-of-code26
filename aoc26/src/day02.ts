function run02(input = "obbvb") {
  console.log("dup1a");
  const program = input.split("");
  const waypoints = "roygbv".split("");

  let distance = 0;

  program.forEach((programStep) => {
    // debugger;
    let stepMade = false;
    let index = 0;
    let waypointFound = false;

    while (!waypointFound) {
      index++;
      if (index > waypoints.length) {
        index = 0;
      }

      if (waypoints[index] == programStep) {
        waypointFound = true;
      }

      distance++;

      // index++;
      // robotPosition++;
      // let a;
      // if (waypoints[index]) {
      //   a = waypoints[index];
      // } else {
      //   a = waypoints[0];
      //   index = 0;
      // }
      // if (programStep == a) {
      //   stepMade = true;
      // }
    }
  });

  console.log(distance);
}

export default run02;
