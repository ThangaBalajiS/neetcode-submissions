// Big O for time is O(n), we ;loop through all the characters in the array of string. while loop through the whole string. O(2n)
// for space, it's O(n), we don't need any extra variables apart from indexing. We save the remaining  string while decoding, so it's O(2n)

class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = ""
        for(let i = 0; i < strs.length; i++){
            res += strs[i].length + "#" + strs[i]
        }
        return res
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const res = [];
        let i = 0,
            currentNum = "";
        while(i<str.length){
            if(str[i] === "#"){
                let starting = i+1;
                res.push(str.substring(starting, starting + parseInt(currentNum)));
                i += parseInt(currentNum) + 1;
                currentNum = ""
            } else {
                currentNum += str[i]
                i++;
            }
        }
        return res
    }
}
