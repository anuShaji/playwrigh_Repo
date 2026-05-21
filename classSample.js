//Class classname{
//}

class student{
name="Anupama"
}
let obj=new student()
console.log(obj.name)
//when new obj is created,a constructor is also created internally
console.log("**********************")
class student1{
    name="Anupama"
    display(){
        console.log(this.name)
    }
}
let obj1=new student1()
obj1.display()
console.log("***********************")
class student2{
    constructor(name){//constructor is a special method in class that's automatically executed when
    //  an object is created and is used to initialize value
        this.name=name;
    }
    display(){
        console.log(this.name)
    }
}
let obj2=new student2("Alice")
obj2.display()
console.log("***********************")

class students4{
    constructor(name,age){
        this.name=name
        this.age=age
    }
    show(){
console.log(this.name,this.age)
    }

} let obj5=new students4("Danny",25) 
let obj6=new students4("Sulu",28)
obj5.show()
obj6.show()
console.log("***********************")

class students5{
    get collage(){//get method is used to retrieve data wit getter moethod we should use return keyword
return "ABC College"

    }
}
let obj7=new students5()
console.log(obj7.collage)