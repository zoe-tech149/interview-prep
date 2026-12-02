function findMaxConsecutiveEvens(nums){

  let bestLength = 0;
  let currentLength = 0;

  for (let i = 0; i < nums.length; i++) {

    if (nums[i] % 2 === 0) {
      currentLength++;
      
      if (currentLength > bestLength) {
        bestLength = currentLength;
      }
    } else {
      currentLength = 0;
    }
  
  }
  
  return bestLength;
}