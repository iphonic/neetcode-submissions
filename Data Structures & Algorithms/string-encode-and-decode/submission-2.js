class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let encodedStr = "";

        for(const str of strs){
            encodedStr = encodedStr + str.length + "~~###~~" + str + "--$$--";
        }

        return encodedStr;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const arrOfStr = str.split("--$$--").filter((str)=>str.length>0);
        let finalArr = [];
        for(const str of arrOfStr){
            const parts = str.split("~~###~~");
            finalArr.push(parts[1]);
        }

        return finalArr;
    }
}
