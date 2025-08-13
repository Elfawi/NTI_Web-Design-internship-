/*const data = [
    {id :"1" , title :"Hello World" , desc :"blablablabla"},
    {id :"2" , title :"World" , desc :"okay"},
    {id :"3" , title :"Hello" , desc :"KO!"},
    {id :"4" , title :"World" , desc :"Cool"},
    {id :"5" , title :"Mohamed" , desc :"Awesome!"}
    ]
    let result = data.find(item =>{
        return item.title.startsWith("M")    })

        console.log(result)*/
        /*
        let degrees =[100,50,70,80,88,95,90,90,50,80]
        let grades = degrees.map(d =>{
        if (d >= 90) return "A"
        else if (d >= 80) return "B"
        else if (d >= 70) return "C"
        else if (d >= 60) return "D"
        else return "F"
})
console.log(grades)
*/

let myBtn = document.querySelector("button")
let myDiv =document.querySelector("div")
myBtn.addEventListener("click",function(e){4
if(this.innerText=="show more"){
this.innerText="show less"
// myDiv.style.height ="10rem"
myDiv.style.display ="none"}
else{ this.innerText="show more"
myDiv.style.display ="block"
}
})
// myBtn.addEventListener("click",function(e){
//    if(this.innerText=="show more"){
//     this.innerText="show less"
//     myDiv.style.display ="none"}
//     else{ this.innerText="show more"
//     myDiv.style.display ="block"
//     }
//     })