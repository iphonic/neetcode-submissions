class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const firstStringArr=s.split("").sort();
        const secondStringArr=t.split("").sort();

        if(firstStringArr.length !== secondStringArr.length) return false;


        let matchedCount = 0;
        for(let i=0;i<firstStringArr.length;i++){
            const firstArrChar=firstStringArr[i];
            const secondArrChar=secondStringArr[i];

            if(firstArrChar === secondArrChar)matchedCount ++;
        }
        if(matchedCount === firstStringArr.length) return true;

        return false;
    }
}
