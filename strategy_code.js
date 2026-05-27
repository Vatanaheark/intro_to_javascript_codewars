//Timmy & Sarah think they are in love, but around where they live, they will only know once they pick a flower each. If one of the flowers has an even number of petals and the other has an odd number of petals it means they are in love.

//Write a function that will take the number of petals of each flower and return true if they are in love and false if they aren't.

function lovefunc(flower1, flower2) {
  // Check if flower1 is even
  let flower1Even = flower1 % 2 === 0;

  // Check if flower2 is even
  let flower2Even = flower2 % 2 === 0;

  // Return true if one is even and one is odd
  return flower1Even !== flower2Even;
}

// There was a test in your class and you passed it. Congratulations!

//But you're an ambitious person. You want to know if you're better than the average student in your class.

//You receive an array with your peers' test scores. Now calculate the average and compare your score!

//Return true if you're better, else false!

//Note:
//Your points are not included in the array of your class's points. Do not forget them when calculating the average score!

function betterThanAverage(classPoints, yourPoints) {
  // Calculate total score
  let sum = 0;

  for (let i = 0; i < classPoints.length; i++) {
    sum += classPoints[i];
  }

  // Calculate average
  let average = sum / classPoints.length;

  // Compare your score with average
  return yourPoints > average;
}

//Given an array of integers as strings and numbers, return the sum of the array values as if all were numbers.

//Return your answer as a number.

function sumMix(x) {
  let sum = 0;

  for (let i = 0; i < x.length; i++) {
    sum += Number(x[i]);
  }

  return sum;
}
