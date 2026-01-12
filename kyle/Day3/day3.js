const fs = require("fs");
const path = require("path");

const inputPath = path.join(__dirname, "test.txt");
const data = fs.readFileSync(inputPath, "utf8");
const batteries = data.split("\n");

// iterate through each index of the array
// make 2 vars first digit and second digit
// save the value of the index with the largest value, set the second digit to the next value
//if that next value for the second digit doesnt exist the first value cannot be that value

let total = 0;
batteries.forEach((battery) => {
  let p1 = 0;
  largerNum = 0;
  for (let i = 0; i < battery.length; i++) {
    if (battery[i] > p1) {
      p1 = battery[i];
    }

    let currentNum = parseInt(p1 + battery[i + 1]);

    if (currentNum > largerNum) {
      largerNum = currentNum;
    }
  }
  total += largerNum;
});
console.log(total);
