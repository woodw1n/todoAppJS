console.log("hi");
let form = document.querySelector("#form")
let input = document.querySelector("#taskInput")
let tasksList =document.querySelector("#tasksList")
let spisok =document.querySelector("#emptyList")


console.log(form,input);
form.addEventListener("submit",(event)=>{})
form.addEventListener("submit",function(event){
    event.preventDefault()  
    console.log("submit!!");
const inputText = input.value
console.log(inputText);
const TaskHTML = `<li class="list-group-item d-flex justify-content-between task-item">
					<span class="task-title">${inputText}</span>
					<div class="task-item__buttons">
						<button type="button" data-action="done" class="btn-action">
							<img src="./img/tick.svg" alt="Done" width="18" height="18">
						</button>
						<button type="button" data-action="delete" class="btn-action">
							<img src="./img/cross.svg" alt="Done" width="18" height="18">
						</button>
					</div>
				</li>`       
tasksList.insertAdjacentHTML("beforeend",TaskHTML)



input.value = ""
input.focus() 
if(tasksList.children.length>1){
    spisok.classList.add("none")
}                        
})
 function addTask(event){    
    event.preventDefault()  
    console.log("submit!!");
const inputText = input.value
console.log(inputText);
const TaskHTML = `<li class="list-group-item d-flex justify-content-between task-item">
					<span class="task-title">${inputText}</span>
					<div class="task-item__buttons">
						<button type="button" data-action="done" class="btn-action">
							<img src="./img/tick.svg" alt="Done" width="18" height="18">
						</button>
						<button type="button" data-action="delete" class="btn-action">
							<img src="./img/cross.svg" alt="Done" width="18" height="18">
						</button>
					</div>
				</li>`
            
tasksList.insertAdjacentHTML("beforeend",TaskHTML)



input.value = ""
input.focus() 
if(tasksList.children.length>1){
    spisok.classList.add("none")
}                        
}

 tasksList.addEventListener("click",(e)=>{
    
    
    if(e.target.dataset.action === "delete"){
        console.log("delite" );
 const parentnode= event.target.closest(".list-group-item")
 parentnode.remove()
    }
    if(tasksList.children.length === 1){
    spisok.classList.remove("none")
	console.log(tasksList.children);
	
}  
 })
  tasksList.addEventListener("click",(e)=>{
    if(e.target.dataset.action === "done"){
console.log("done" )
const parniode =e.target.closest(".list-group-item")
console.log(parniode);
 const taskTITLE=parniode.querySelector(".task-title")
 taskTITLE.classList.toggle("task-title--done")  
    }
})




