const MIN_NUMBER = 1;
const MAX_NUMBER = 1000;

export default function getRandomNumber() {
  const ramdomNumber = Math.floor(Math.random() * MAX_NUMBER) + MIN_NUMBER;

  console.log(ramdomNumber);
}

getRandomNumber();
