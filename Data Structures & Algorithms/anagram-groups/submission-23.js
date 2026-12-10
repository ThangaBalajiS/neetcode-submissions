//hash saves the result

class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let hash = new Map();
        for(let i=0;i<strs.length;i++){
            let sortedKey = this.createKey(strs[i]);
            if(hash.has(sortedKey)){
                hash.get(sortedKey).push(strs[i])
            } else {
                hash.set(sortedKey, [strs[i]] )
            }
        }
        return [...hash.values()]
    }

    createKey(str){
        return str.split("").sort().join("");
    }
}
