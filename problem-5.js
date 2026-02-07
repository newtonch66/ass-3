/*function signature/sample */
function  analyzeText(str) {
    if (typeof str !== 'string' || str.trim()===''){
        return 'Invalid';

    }

    let token = str.split(' ').join('').length

    let words = str.split(' ');
    let longWords ='';

    for( let word of words ){
        if (word.length > longWords.length){
            longWords = word;
        }
    }

    return{
        longwords: longWords,
        token: token
    };


}
