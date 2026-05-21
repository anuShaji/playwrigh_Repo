class Parent{
show(){
    console.log("Hello World")
}
}

class Child extends Parent{


}

let obj=new Child()
obj.show()
console.log("*****************************")

class Animal{
    eat(){
        console.log("different animals")
    }
}
class Cow extends Animal{
drink(){
    console.log("drinks water")
}
}
let obj1=new Cow()
obj1.eat()
obj1.drink()
console.log("***************************")

class Person{
constructor (name){
this.name=name
}
display(){
    console.log("Hello "+this.name)
}
}

class Behaviour extends Person{
    show(){
        console.log("Hey Bob")
    }
}
let obj3=new Behaviour("Ramu")
obj3.display()
obj3.show()
console.log("************************************")
class Parent1{ //method with super keyword
show(){
    console.log("Method in parent")
}
}
class Child1 extends Parent1{
show(){
    console.log("Child class method ")
    super.show()
}
}
let obj4=new Child1
obj4.show()
console.log("************************************")
//super inside constructor
class Person2{
constructor(name,age){
    this.name=name
    this.age=age
}
}
class student2 extends Person2{
constructor(name,age,mark){
    super(name,age)
    this.mark=mark
}
show(){
    console.log("Name "+this.name+" Age "+this.age+" Mark "+this.mark)
}
}
let obj6=new student2("Anu",25,50)
obj6.show()