const removeFromArray = function(arr, ...remove) {
    console.log(remove.length)
    if (arr.length >= 1){
        for (let i = 0 ; i < remove.length ; i++){
            arr = arr.filter(item => item !==remove[i]);
            console.log(arr)
        }
        return arr
    }
};
console.log(removeFromArray([1, 2, 3, 4], 3, 2))

// Do not edit below this line
module.exports = removeFromArray;
