class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let res = [],
            seen = {};
        for(let i=0;i<strs.length;i++){
            let charKey = this.getCountKey(strs[i])
            if(seen[charKey] != undefined){
                res[seen[charKey]].push(strs[i]);
            } else {
                let length = res.push([strs[i]])
                seen[charKey] = length - 1;
            }
        }
return res;
    }

    getCountKey(str){
        let arr = [],
            strHash = new Map();
        
        for(let i = 0; i< str.length; i++){
            let charCode = str.charCodeAt(i) -97;
            strHash.set(charCode, (strHash.get(charCode) || 0) + 1)
        }

        for(let [char, count] of strHash){
            arr[char] = count;
        }
        return arr.join("#")
    }
}
