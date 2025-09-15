const word = prompt("ваше слово")
const length = word.length
let result
a = Math.sqrt(length)
if (Number.isInteger(a)) 
    {result = 1}
else
    {result = 0}
console.log(result)
