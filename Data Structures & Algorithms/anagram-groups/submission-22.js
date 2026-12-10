//with seperate array for result 

class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let hash = new Map(),
        result = [];
        for(let i=0;i<strs.length;i++){
            let sortedKey = this.createKey(strs[i]);
            if(hash.has(sortedKey)){
                result[hash.get(sortedKey)].push(strs[i])
            } else {
                let newResultLength = result.push([strs[i]]);
                hash.set(sortedKey, (newResultLength - 1) )
            }
        }
        return result
    }

    createKey(str){
        return str.split("").sort().join("");
    }
}
