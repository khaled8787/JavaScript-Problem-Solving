// Problem 1: Reverse a String

function reversString (str){
    let reversed = '';
    for(let i = str.length - 1; i >= 0; i--){
        reversed += str[i];
    }
    return reversed
}

console.log(reversString('programming'));



// Problem 2: Count Vowels in a String

function countVowels(str){
    const vowels = "aeiouAEIOU";
    let count = 0;
    for(let i = 0; i < str.length; i++){
        if(vowels.includes(str[i])){
            count++;
        }
    }
    return count;
}

console.log(countVowels('programming hero'))




// Problem 3: Check for Palindrome

function isPalindrome(str){
    const lowerStr = str.toLowerCase();
    let left = 0;
    let right = lowerStr.length - 1;
    while(left < right){
        if(lowerStr[left] !== lowerStr[right]){
            return false;
        }
        left++;
        right--;
    }
    return true;
}


console.log(isPalindrome('kalak'))





// Problem 4: Find the Maximum Number in an Array

function findMaxNumber(arr){
    let max = [0];
    for(let i = 1; i < arr.length; i++){
        if(arr[i] > max){
            max = arr[i];
        }
    }
    return max;
}

console.log(findMaxNumber([12, 45, 77, 32]))





// Problem 5: Remove Duplicates from an Array

function removeDuplicates(arr){
    let array = [];
    for(let i = 0; i < arr.length; i++){
        if(!array.includes(arr[i])){
            array.push(arr[i])
        }
    }
    return array;
}

console.log(removeDuplicates([5, 5, 6, 7, 6, 8]));






// Problem 6: Sum of All Numbers in an Array

function sumArray(arr){
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        sum += arr[i];
    }
    return sum;
}

console.log(sumArray([5, 0, 15]));







// Problem 7: Find Even Numbers in an Array

function findEvenNumbers(arr){
    let array = [];
    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 === 0){
            array.push(arr[i]);
        }
    }
    return array;
}

console.log(findEvenNumbers([2, 8, 10, 13, 15]));







// Problem 8: Capitalize First Letter of Each Word

function capitalizeWords(str){
    let words = str.split(' ');
    let result = [];
    for(let i = 0; i < words.length; i++){
        let capitalizeWord = words[i][0].toUpperCase() + words[i].slice(1);
        result.push(capitalizeWord);
    }
    return result.join(' ');
}

console.log(capitalizeWords("programming hero"));






// Problem 9: Find the Factorial of a Number

function factorial(num){
    let result = 1;
    for(let i = 1; i <= num; i++){
        result = result * i;
    }
    return result;
}

console.log(factorial(10));






// Problem 10: PingPong Challenge

function pingPong(){
    for(let i = 0; i <= 20; i++){
        if(i % 3 === 0 & i % 5 === 0){
            console.log('PingPong')
        }
        else if(i % 3 === 0){
            console.log('Ping')
        }
        else if(i % 5 === 0){
            console.log('Pong')
        }
        else{
            console.log(i)
        }
    }
}

pingPong();