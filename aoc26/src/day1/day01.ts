function day01(input = [], dir = false) {
  const exampleInput = [
    57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
    43, 76,
  ];
  // @ts-ignore
  let occurenceMap = [];
  console.log(input[10]);
  // const containerIDs = [...input];

  input.forEach((id) => {
    // @ts-ignore
    const f = occurenceMap.find((el) => el.item == id);

    if (f) {
      f.counter++;
      return;
    }

    occurenceMap.push({
      item: id,
      counter: 1,
    });
  });

  // @ts-ignore
  return occurenceMap
    .sort((a, b) => {
      return dir ? a.counter - b.counter : b.counter - a.counter;
    })
    .filter((el, i) => {
      return i < 3;
    })
    .map((el) => el.item)
    .reduce((prev, curr) => prev * curr, 1);
}

export default day01;
