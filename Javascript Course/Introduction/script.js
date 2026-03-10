//  console.log('Happy New Year')
       // alert("hi")
       
       //variables
      //  let score = 0   //initialization
      //  score = 10        //assignment
      //  console.log("score is " + score)    
      //  console.log("hello")
      //  amount=1000
      //  console.log("Your bill amount is Rs. "+amount)
       //const pi = 3.14
       //pi = 5
       //console.log("the val of pi is "+pi)
      // var val = 30    //old version

       //operators      typeof a  'number'

       /*
       1. Arithematic operator : +  -  *  /  %  ++  --
       2.Assignment operator   : =  +=  -=  *=  /=  %=
       3.Comparision operator  : ==  !=  <  >  <=  >= ?
       4.Logical operator      : && || !
       5.Bitwise operator      : & | ~ << >> >>>
       */

       //user input    this prompt will always take this as a string
    //    let name = prompt("what is your name")
    //    console.log("hi "+name)

      //  let tickets = prompt("how many tickets do you want?")
      //  console.log("you should pay"+ Number(tickets)*20)

      //  let a = prompt("enter a number")
      //  console.log( Number(a)+10)

      //strings - group of characters

      // let str1 = "strive not to be success,"
      // let str2 = "but rather to be a value"

      /*partitioning string
      slice(start,end)
      substring(start,end)
      substr(start,length) 
      replace(old,new)
      str1.uppercase(),lowercase(),length,trim(),trimstart(),trimend()

      let bill='rs.10'
      bill.length-5
      bill.padEnd(7,0)  -'rs.1000'    padStart()
      str1[1]  or  str1.charat(1)


      template literals - introduced in 2015 with ECAMScripts or ES6
*/

let firstname = "ramya"
let lastname = "murali"
let city ="chennai"
// console.log(firstname +" "+ lastname + " lives in " + city)

//backtick

//string interpolation
// console.log( `${firstname} ${lastname} lives in ${city}`)

//multiline
let msg =`happy
birthday`
// console.log(msg)

//single and double quotes  in string 
msg = "cat's name is toto"
msg = `cat's name is "toto"`

// console.log(msg)

let itemcount = `"You have 5 items in your cart.
Your bill amount is $95"`
// console.log(itemcount)

//arrays
let cities = ["chennai","madurai","trichy"]
let marks = [78,56,67,54,98]
// console.log(marks.length)
// console.log(cities[1]) 
// console.log(cities[3])
// console.log(marks[marks.length-1])
// let arr = [5,6,7,'a',"abc",[3,4]]
// console.log(arr)
// console.log(arr[5][1])

//2d array
let matrix = [[2,4,6],[6,8,9],[1,5,3]]
// console.log(matrix[2][1])

// let array=['a','b','c','d','e']
// array.push('f')
// console.log(array)
// console.log(array.pop()) //removes the last element
// console.log(array.shift()) //removes the first element  we can use unshift()to add element in first place
// console.log(array)
// array.splice(2,2)
// // console.log(array)
// array.splice(1,1,'m')
// // console.log(array)
// array.splice(1,2,'x','y')
 // console.log(array)

// console.log(array.slice(1,2))
// // console.log(array.reverse())
// let str=array.join()
// // console.log(str)
// let str3 = "g,t,r,e"
// let arr3 = str3.split(",")
// // console.log(arr3)
// let firstarr =[1,2,3]
// let secondarr =[4,5,6]
// let joinedarr = [firstarr,secondarr]
// // console.log(joinedarr)
// joinedarr=firstarr.concat(secondarr)
// console.log(joinedarr)

//if else - conditional statement

let pwd_correct = false
if(pwd_correct){
  // console.log("your are logged in")
}
else{
  // console.log("incorrect password")
}
age=62
gender='female'
if(age>60 && gender=='female'){
  // console.log("your are avaiable")
}





//objects in javscript

let item={
  name: 'phone',
  price:25000,
  quantity:1,
  categories:['electronics','phones'],
  dimensions:{
    length:7,
    breadth:3.5,
    height:.5
  }
}
// console.log(item)
// console.log(item.categories[0])
// console.log(item.dimensions.length)
let item2=new Object();
item2.name='charger'
item2.price=400
item2.quantity=1
// console.log(item2)

// console.log(item.price)
item.price=3400
// console.log(item.price)

item.returnable=true
// console.log(item)
// console.log(item['price'])
item['returbale'] = false

let key = 'price'
item[key] = 27500
item.key = 28000 //doesn't work
// console.log(item)

item = {
  name: "phone", 
  quantity:1,
  price:25000,
  buy: function(){
    // console.log('item added to cart')
  },
  addToList(){
    // console.log('item added to list')
  }
}
item.buy()
item.addToList()
item.buy()
item.addToList()
item.buy()
item.addToList()
item.buy()
item.addToList()


//loops - for,while,dowhile

for(let i=1;i<=5;i++){
  // console.log("hello")
}
let i
for(i=1;i<=5;i++){
  // console.log(i)
}
// console.log("outside loop ",i)

//print 10 - 1
for(i=10;i>=1;i--){
  // console.log(i)
}
// console.log('while loop')
i=0
while(i>=1){
  // console.log(i)
  i--;
}

// console.log('outside loop ', i)

// console.log('do while loop')
i=0
do{
  // console.log(i)
  i--;
}while(i>=1)

//break - stops the loop

// while(true){
//   let num = Number(prompt('enter a number'))
//   if(!isNaN(num))     //NaN=not a number
//     break;
// }

// console.log('continue demo')
//continue - skips the current iteration
for(i=1;i<=10;i++){
  if(i%3==0)
    continue
  // console.log(i)
}

//for...of  
let a = ['apple','orange','grapes','mango']

for(i=0;i<a.length;i++)
  // console.log(a[i].toUpperCase())


for(let fruit of a)
  // console.log(fruit)

// //for..in
item = {
  name: "phone", 
  quantity:1,
  price:25000
}

for(let key in item){
  // console.log(item[key])
}

//functions

//function declaration -  hoisting occurs
function ispositive(num) {
  return num>0
}
//console.log(ispositive(-3))

function sayhello() {
 // console.log('hello')
}
sayhello()

function findproduct(a,b) {
  return a*b
}
// console.log(findproduct(2,3)) //hoisting - we can call the function anywhere in the program
// console.log(findproduct)
// console.log(typeof findproduct)

//default parameters
function greet(name="there") {
 // console.log("hi",name)
}
// greet('ram')
// greet()

//recursion - the function that calls by itself 
function factorial(n) {
  if(n==1)
    return 1
  return n*factorial(n-1)
}
//console.log(factorial(5))

//function expression
let c = 100
let isEven = function (num) {
  return num%2==0
}
// console.log(isEven(5))
// console.log(isEven)
let v = [2,4,6,9,8]
let findsum = function(v){
  let sum=0
  for(let val of v){
    sum=sum+val
  }
  return  sum
}
// console.log(findsum(v))

// let volume = function (l,b,h) {
//   return l*b*h
// }
// console.log(volume(2,3,4))

//arrow function
let volume = (l,b,h) => {return l*b*h}  //l*b*h we can also give like this for  a single line formula
// console.log(volume(2,3,4))
let sumofv=(v) => { 
  let sum=0
  for(let val of v){
    sum=sum+val
  }
  return  sum
}
// console.log(sumofv(v))

//area of a circle
let area = r => Math.PI*r*r
// console.log(area(5))

// console.clear()
//variable arguments - rest arguments
let prod=function(...args){
  let result = 1
  for(let val of args)
    result *=val //result = result*val
  return result
}
// console.log(prod(3,6,7,4,5))

let prod2=function(){
  let  result = 1 
  for(i=0;i<arguments.length;i++)
    result *=arguments[i]
  return result
}
// console.log(prod2(4,8,7,9,3))

//generators  - generates value one by one
function*indexGenerator(){
  let index=1
  while(true){
    yield index++
  }
}
const gen=indexGenerator()
// console.log(gen.next().value)
// console.log(gen.next().value)
// console.log(gen.next().value)
// console.log(gen.next().value)
// console.log(gen.next().value)

// console.log("hello everyone")

//call back

function greetConsole(name) {
  console.log('hello',name)
}
function greetheading(name) {
  const heading = document.querySelector('h1')
  heading.innerHTML='hello '+ name
}
function greet(callback){
  // console.log(callback)
  callback('Ram')
}

greet(greetConsole)
// greet(greetheading)

greet(name =>{
  const heading = document.querySelector('h1')
  heading.innerHTML='hello '+ name
})

arr = ['deepa','suresh','ramya']
arr.forEach(print) 

function print(val){
  console.log(val)
}
// console.log(print(1234))

arr.forEach(val=> console.log(val))
console.log(arr)

arr.forEach((val,index,arr)=>{
  arr[index]=val
})
console.log(arr)

arr=['ECE','IT','CSE','EEE']
arr.forEach(val=>{
  const opt=document.createElement('option')
  opt.textContent=val
  opt.value=val
  document.getElementById('branch').appendChild(opt)
});