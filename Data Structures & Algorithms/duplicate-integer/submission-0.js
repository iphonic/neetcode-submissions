class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let hasDuplicate = false;
        for(let i=0; i<nums.length; i++){
            const num=nums[i];
            const restArr=nums.slice(i+1,nums.length);
            if(restArr.includes(num)){
                hasDuplicate=true;
                break;
            }
        }

        return hasDuplicate;
    }
}
