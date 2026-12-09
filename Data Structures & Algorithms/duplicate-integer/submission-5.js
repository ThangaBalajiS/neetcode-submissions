class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let dict = {}
        for(let i = 0; i < nums.length; i++){
            if(dict[nums[i]]){
                return true
            }
            dict[nums[i]] = true
        }
        return false
    }
}
