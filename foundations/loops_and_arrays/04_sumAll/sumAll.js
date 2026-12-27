const sumAll = function(num1, num2) {

    var sum = 0;
    var min;
    var max;

    if (num1 % 1 != 0 || num2 % 1 != 0 || num1 < 0 || num2 < 0 || !Number.isInteger(num1) || !Number.isInteger(num2)){
        return `ERROR`
    }
    else if (num1 > num2){
        max = num1
        min = num2
    }
    else{
        max = num2
        min = num1
    }

    for (var i = min ; i <= max ; i++){
        sum += i;

    }
    return sum
};

// Do not edit below this line
module.exports = sumAll;
