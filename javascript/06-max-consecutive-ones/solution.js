function findMaxConsecutiveOnes(nums) {

  let bestLength = 0;
  let currentLength = 0;

  for (let i = 0; i < nums.length; i++) {

    if (nums[i] === 1) {

      currentLength++;

      if (currentLength > bestLength){
        bestLength = currentLength;
      }
    } else {
      
      currentLength = 0;
    }
  }

  return bestLength;
  
}

console.log(findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1, 0, 1])); 