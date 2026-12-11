class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let arr = Array.from({length: nums.length}, ()=>[]),
            res = [],
            countOfEach = {};
        for(let i = 0; i< nums.length; i++){
            countOfEach[nums[i]] = (countOfEach[nums[i]] || 0) + 1;
        }
        Object.keys(countOfEach).forEach(item =>{
            arr[countOfEach[item] - 1].push(item)

        })

        let usedCount = 0,
            i = arr.length - 1;
        while(usedCount<k){
            let itemsLeft = k - usedCount;
            if(arr[i].length){
                let itemsToPush = []
                if(itemsLeft < arr[i].length ){
                    itemsToPush = arr[i].slice(0, itemsLeft)
                } else {
                    itemsToPush = arr[i];
                }
                res = res.concat(itemsToPush)
                usedCount += itemsToPush.length
            }
            i--;
        }
        return res
    }
}
