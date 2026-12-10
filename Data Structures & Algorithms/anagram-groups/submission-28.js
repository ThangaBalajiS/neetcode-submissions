//charCode method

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
        let resArr = [];
        for(let i=0;i<26;i++){
            resArr.push(0);
        }
        str.split("").forEach((c,i) => {
            let charCode = c.charCodeAt(0) - 97;
            resArr[charCode] += 1;
        });
        return resArr.join("#");
    }
}
