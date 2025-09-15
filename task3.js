const a = +prompt('число а')
const b = +prompt('число b')
const sign = prompt('*/+-')

if (isNaN(a)) 
    {throw new Error("введен неверный знак a")}
if (isNaN(b)) 
    {throw new Error("введен неверный зна b")}

let result
if (sign == "*")
    {result = a*b}
else if (sign == "/")
    {result = a/b}
else if (sign == "+")
    {result = a+b}
else if (sign == "-")
    {result = a-b}
else
    {throw new Error("неверно выбрано действие")}
console.log(result)