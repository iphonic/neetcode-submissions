class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let firstIndex=0;
        let secondIndex=-1;
        for(let i=0;i<nums.length;i++){
            const curNum=nums[i];

            for(let j=i+1;j<nums.length;j++){
                const nextNum=nums[j];
                if((curNum + nextNum) === target){
                    secondIndex=j;
                    break;
                }
            }

            firstIndex=i;

            if(secondIndex !== -1)break;
        }

        return [firstIndex, secondIndex];
    }
}
