const temp = prompt ('температура')
const weather = prompt ("clear/cloudy")

if (isNaN(temp)) 
    {throw new Error("неверно введен промежуток температуры")}
if (weather != "clear"&&weather !="cloudy") 
    {throw new Error("неверно введен промежуток погоды")}

let result;
if (temp >= 25 && weather === "clear") 
    {result = "golf"}
else if(temp <=24 && temp >=10, weather === "cloudy")
     {result = "bowling"}
else 
    {result = "hiking"}
console.log(result)

