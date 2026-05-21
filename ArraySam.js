
let x=[1,2,3,4,5,6]
console.log(x)

let y=Array(1,2,3)
console.log(y)

let z=Array(3)
// console.log(z)
// z.push(1)
// z.push(2)
// z.push(3)
// console.log(z)
for(let i=1;i<=5;i++){
    z.push(i)
}console.log(z)
console.log(z.length)
let fruits=["Banana","Apple","Orange","Grapes","Mango"]
fruits.sort()
console.log(fruits)

let num=[4,8,9,12,34,55,854,3,22,11,22]
num.sort((a,b)=>a-b)//a-b ascending order b-a descendi
console.log(num)