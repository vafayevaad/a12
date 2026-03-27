// 1-masala

// function longestPalindrom(str) {
  // let result = ""

  // for (let i = 0; i < str.length; i++) {
  //   for (let j = i + 1; j <= str.length; j++) {
  //     let a = str.slice(i, j)

  //     if (a === a.split("").reverse().join("") && a.length > result.length) {
  //       result = a
  //     }
  //   }
  // }
  // return result
// }
// console.log(longestPalindrom("babad"));

// 2-masala

// function rotateArray(arr, b) {
//   return arr.slice(b).concat(arr.slice(0, b))
// }

// console.log(rotateArray([1, 2, 3, 4, 5], 2));

// 3-masala

// function twoSum(arr, target) {
//   let map = {}

//   for (let i = 0; i < arr.length; i++) {
//     let num = target - arr[i]

//     if (map[num] !== undefined) {
//       return [map[num], i]
//     }
//     map[arr[i]] = i
//   }
// }
// console.log(twoSum([2, 7, 11, 15],9));

// // 4-masala

// function checkSum(arr, n) {
//   let sum = arr.reduce((a, b) => a + b, 0)
//   return sum === n
// }
// console.log(checkSum([2, 4, 1], 7));

// 5-masala

// function arrayDifference(a, b) {
//   return a.filter(x => !b.includes(x)).concat(b.filter(x => !a.includes(x)))

// }
// console.log(arrayDifference([2,4,1], [2, 3, 8]));

// 6-masala

// function mostFrequent(arr) {
//   let count = {}
//   let max = 0
//   let result

//   for (let num of arr) {
//     count[num] = (count[num] || 0) + 1

//     if (count[num] > max) {
//       max = count[num]
//       result = num
//     }
//   }
//   return result
// }
// console.log(mostFrequent([1, 3, 1, 3, 2, 1]));

// 7-masala

// function incrementDigits(str) {
//   let result = ""

//   for (const char of str) {
//     if (!isNaN(char) && char !== " ") {
//       result += Number(char) + 1
//     }else {
//       result += char
//     }
//   }
//   return result
// }
// console.log(incrementDigits("abs123"));

// 8-masala

// function longestIncreasing(arr) {
//   if (arr.length === 0) return 0

//    let maxlen = 1   
//    let currentlen = 0
//    for (let i = 0; i < arr.length - 1; i++) {
//     if (arr[i + 1] > arr[i]) {
//       currentlen++
//     }else {
//       currentlen = 1
//     }
//     if (currentlen > maxlen) {
//       maxlen = currentlen
//     }
//    }
//    return maxlen
// }
// console.log(longestIncreasing([10, 20, 30, 10, 40, 50, 52, 55, 61]));

// 9-masala

// function countOccur(arr) {
//   let count = {}

//   for (const num of arr) {
//     count[num] = (count[num] || 0) + 1
//   }
//   return count
// }
// console.log(countOccur([1, 2, 2, 3, 4, 4, 4, 5]));

// 10-masala

// function matrixSum(matrix) {
  // let sum = 0

  // for (let row of matrix) {
  //   for (let num of row) {
  //     sum += num
  //   }
  // }
  // return sum
// }
// console.log(matrixSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));
