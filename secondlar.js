let array = [66, 102, 96, 204, 1076, 3, 35, 3462, 67]
// let largest = array[0]
// let secondlargest = 0;
// for (i = 0; i < array.length; i++) {
//     if (array[i] > largest) {
//         secondlargest = largest;
//         largest = array[i];
//     }
// }
// console.log(secondlargest)
let num = array.sort((a, b) => b - a)
console.log(array[1])