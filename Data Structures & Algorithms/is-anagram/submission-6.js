class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length){
            return false
        }
        let sDict = this.getDict(s),
            tDict = this.getDict(t);
        for(let i in sDict){
            if(tDict[i] !== sDict[i]){
                return false
            }
        }
        return true

    }

    getDict(s){
        let dict = {}
        for(let i = 0; i < s.length; i++){
            let c = s.charAt(i);
            if(dict[c]){
                dict[c] += 1;
            } else {
                dict[c] = 1;
            }
        }
        return dict;
    }
}
