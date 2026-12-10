class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let dict = {};
        for(let i = 0; i < nums.length; i++){
            let remainder = String(target - nums[i]);
            if(dict[remainder] != null){
                return [dict[remainder],i]
            } else {
                dict[nums[i]] = i;
            }
        }
    }
}
