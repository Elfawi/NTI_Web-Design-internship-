let order ,choice;

do{
    console.log("1 for checkin");
    console.log("2 for meat");
    console.log("3 for Fish");
    console.log("Enter exit Word to exit");
    choice =prompt("Enter Your order");
    switch(choice){
        case 1 : order ="checkin" ;break;
        case 2 : order ="meat"; break;
        case 3 : order ="fish"; break;
        case "exit" : order ="exit" ;break;
        default: console.log("invalid choice");
        }
    if(order != "exit")
    console.log("you have oredrd",order);
    
}while(order!="exit");

/* let birthyear = prompt("Enter your Birthyear");

if(birthyear >=1920 && birthyear <=2024){
switch (birthyear % 12){
case 0: console.log("monkey");break;
case 1: console.log("rooster");break;
case 2: console.log("dog");break;
case 3: console.log("pig");break;
case 4: console.log("rat");break;
case 5: console.log("ox");break;
case 6: console.log("tiger");break;
case 7: console.log("rappit");break;
case 8: console.log("dragon");break;
case 9: console.log("snake");break;
case 10: console.log("horse");break;
case 11: console.log("sheep");break;
default: console.log("undefiend one");
}}
else 
console.log(`you entered ${birthyear} and not accepted`);*/
let Name="Mohamed";
function getName(){
    return Name;
}
console.log(getName());