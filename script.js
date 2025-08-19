// Problem 1
function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("hello")); 



// Problem 2
function countVowels(str) {
  let vowels = "aeiou";
  let count = 0;

  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("programming")); 


// Problem 3
function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false


// Problem 4
function findMax(arr) {
  let max = arr[0]; 

  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }

  return max;
}

console.log(findMax([5, 1, 9, 3]));

// Problem 5
function removeDuplicates(arr) {
  let uniqueArr = [];

  for (let num of arr) {
    if (!uniqueArr.includes(num)) {
      uniqueArr.push(num);
    }
  }

  return uniqueArr;
}

// Problem 6
function sumArray(arr) {
  let sum = 0;

  for (let num of arr) {
    sum += num;
  }

  return sum;
}

console.log(sumArray([1, 2, 3, 4]));


// Problem 7
function findEvenNumbers(arr) {
  let evens = [];

  for (let num of arr) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }

  return evens;
}

console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); 


// Problem 8
function capitalizeWords(str) {
  let words = str.split(" ");
  let result = [];

  for (let word of words) {
    let capitalized = word.charAt(0).toUpperCase() + word.slice(1);
    result.push(capitalized);
  }

  return result.join(" ");
}

console.log(capitalizeWords("hello world")); 


// Problem 9
function factorial(n) {
  let fact = 1;

  for (let i = 1; i <= n; i++) {
    fact *= i;
  }

  return fact;
}

console.log(factorial(5));




// Problem 10
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

pingPong();