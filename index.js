const userInput = prompt(
  "Please enter some some froyo flavors separated by commas.",
  "vanilla,vanilla,vanilla,strawberry,coffee,coffee"
);
let inputArray = userInput.split(",");

//console.log(inputArray);

let vCount = 0;
let sCount = 0;
let cCount = 0;
let oCount = 0;
const countMatchingValues = () => {
  for (let i = 0; i < inputArray.length; i++) {
    if (inputArray[i] === `vanilla`) {
      vCount++;
    } else if (inputArray[i] === `strawberry`) {
      sCount++;
    } else if (inputArray[i] === `coffee`) {
      cCount++;
    } else if (
      inputArray[i] !== `vanilla` &&
      inputArray[i] !== `strawberry` &&
      inputArray[i] !== `coffee`
    ) {
      oCount++;
    }
  }
  console.log(
    `Vanilla orders: ${vCount}. Strawberry orders: ${sCount}. Coffee orders: ${cCount}.`
  );
  if (oCount > 0) {
    console.log(`Other flavor orders: ${oCount}.`);
  }
};

countMatchingValues();
