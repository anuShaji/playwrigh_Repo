// Syntax using object literals
// let object_name={
//     Key1 : Value1,
//     Key2 : Value2
// }

let students={
    name:"Anupama",
    age:28
}
console.log(students.name,students.age)
console.log("*****************")

//object literal with methods
let a = {
    first_name: "Anupama",
    last_name: "Shaji",
    full_name: function() {
        console.log(this.first_name + " " + this.last_name);
    }
}

a.full_name(); // function call

console.log("First_name: " + a.first_name);
console.log("Last_name: " + a.last_name);
console.log("**********************************")
//Short hand method
let students1={
    name1: "Anupama Shaji",
    age1 : 28,
    study(){
        console.log(this.name1,this.age1)
    }

}
students1.study()
console.log("**********************************")
//object literal with parameters
let students2={
    name1: "Anupama Shaji",
    age1 : 28,
    study(subject){
        console.log(this.name1+" is studying "+ subject)
    }}
    students2.study("maths")
     students2.study("bio")
     console.log(students2.name1)

console.log("**********************************")
//calling method with return values
     let student3={
        name:"Alice",
        study(subject){
            return this.name + " is studying " + subject
        }
     }
     //calling the mehtod as storing the return value
     let result1=student3.study("Mathematics")
     let result2=student3.study("Biology")
     //printing
     console.log(result1)
     console.log(result2)
     