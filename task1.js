const price = Number(prompt("доход"))
const range = prompt("промежуток времени (month, day week)")



if (isNaN(price)) 
    {throw new Error("неверно введен промежуток дохода")}
if (range != "month"&&range !="day"&&range !="week") 
    {throw new Error("неверно введен промежуток времени")}

const formattedprice = price.toLocaleString('ru',{
    style: "currency",
    currency: "RUB"
})

const result = `${formattedprice} в ${range}`
console.log (result)