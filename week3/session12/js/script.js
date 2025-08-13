
let myData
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


let addForm =document.querySelector("#addForm")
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
})



