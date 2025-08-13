// let names =["Ahmed","Mohamed","Ali","kareem"];

// names.forEach((value ,ind ,arr) =>{
// console.log(`${ind} => ${value}`)
// })
// console.log(names);


// default value for parameter
// function welcome(userName ="Guest"){
// console.log(`welcome ${userName} to my page`)
// }
// welcome("Mohamed");


// const add = (x,y) => x+y;
// console.log(add(10,15));
const todos=[];

const showItems =()=>
    todos.forEach(item ,console.log(`id:${id}\n title ${title}\n desc.. ${description}`));
let item;
let ch;
let myItem 
const getItemDataFromUser =() =>{
     item ={
        id :prompt("enter item id"),
        title :prompt("enter item title"),
        description:prompt("enter item desc. ")
    }
    return item;
}
const addItemToList =(item) => {
todos.push(item);
}
do{
    ch=prompt("1- to add an item \n2- to edit an item \n3-show all \n4- to delete item \nPress 0 to exit")
    switch(ch){
case "1": myItem =getItemDataFromUser();
addItemToList(myItem); break;
case "2":console.log("delete ...");break;
case '3':showItems(myItem);break;
case "0":console.log("Bye");break;
default : console.log("invalid choice");
    }
}while(ch !=0)