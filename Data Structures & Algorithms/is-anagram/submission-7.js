class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) {
            return false;
        }
        let dict = {};
        for(let i = 0; i < s.length; i++){
            dict[s.charAt(i)] = (dict[s.charAt(i)] || 0) + 1
            dict[t.charAt(i)] = (dict[t.charAt(i)] || 0) - 1
        }
        return Object.values(dict).every(c => c=== 0)
    }
}
