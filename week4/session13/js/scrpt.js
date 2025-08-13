let myData

let addForm =document.querySelector("#addForm")

let allData =document.querySelector("#allData")
const readFromStorage =(keyName = "tasks") => {

try{
myData =JSON.parse(localStorage.getItem
    (keyName)) || []
    if (!Array.isArray(myData)) throw new Error
    ("Array is required")
}
catch(e){
myData =[]
}
return myData
}

const writeIntoStorage =(data ,keyName ="tasks")=>{
        localStorage.setItem(keyName,JSON.stringify(myData))
}

if(addForm){
addForm.addEventListener("submit", function(e){
e.preventDefault()
let newData={
    id : Date.now(),
    title : addForm.elements.taskTitle.value,
    description : addForm.elements.taskDesc.value
}

let allTasks =readFromStorage()
allTasks.push(newData)
writeIntoStorage(allTasks)
addForm.reset()
window.location.href ="index.html"
})

}
if(allData){
let allTasks =readFromStorage()
allTasks.forEach(task => {
let x =`<tr>
            <th scope="row">${task.id}</th>
            <td>${task.title}/td>
            <td>${task.description}</td>
            <td><a href="single.html?id=${task.id}" class="btn btn-success me-3">Show</a>
              <a href="edit.html?id=${task.id}" class="btn btn-warning me-3">Edit</a>
              <button class="btn btn-danger">Delete</button></td>
          </tr>`
          allData.innerHTML +=x;

})
}