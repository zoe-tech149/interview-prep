function countEvens(nums) {

  let evenNums = 0;

  for (let i = 0; i < nums.length; i++) {

    const number = nums[i];

    if (number / 2 === 0 ) {
      evenNums++;
    }

  }

  return evenNums;

}

console.log(countEvens([3, 8, 12, 5, 6])); // 0