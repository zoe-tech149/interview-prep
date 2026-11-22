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