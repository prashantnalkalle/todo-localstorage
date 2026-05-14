const todocontainer = document.getElementById('todocontainer')
const todoform = document.getElementById('todoform')
const todoformcontrol = document.getElementById('todoformcontrol')
const addtodo = document.getElementById('addtodo')
const updatetodo = document.getElementById('updatetodo')

let todoArr =[]

todoArr = JSON.parse(localStorage.getItem('todoArr'))



function snakbar(msg){
    Swal.fire({
        title: msg,
        icon : 'success',
        timer : 3000
    })
}

function templating(arr){
    let result =``
    
    arr.forEach(ele =>{
        result+= `<li class="list-group-item d-flex justify-content-between" id='${ele.todoId}'>
						<strong>${ele.todoItem}</strong>
						<div>
							<i role='button' class="fa-regular fa-pen-to-square fa-2x text-success" onclick="Onedit(this)"></i>
			    			<i role='button' class="fa-solid fa-trash fa-2x text-danger" onclick="OnRemove(this)"></i>
						</div>
				    </li>`
    })

    todocontainer.innerHTML = result
}


function onsubmit(ele){
    ele.preventDefault()

    let newtodo ={
        todoItem : todoformcontrol.value,
        todoId : Date.now().toString()
    }

    todoArr.push(newtodo)
    localStorage.setItem('todoArr',JSON.stringify(todoArr))

    todoform.reset()

    let li = document.createElement('li')
    li.className = 'list-group-item d-flex justify-content-between'
    li.id = newtodo.todoId

    li.innerHTML = `<strong>${newtodo.todoItem}</strong>
					    <div>
							<i role='button' class="fa-regular fa-pen-to-square fa-2x text-success" onclick="Onedit(this)"></i>
							<i role='button' class="fa-solid fa-trash fa-2x text-danger" onclick="OnRemove(this)"></i>
				    	</div>`



 todocontainer.append(li)

 snakbar(`The Todo Item ${newtodo.todoItem} is Added successfully!!!`)
    

}

function OnRemove(ele){
    let removeId = ele.closest('li').id

    let getconfirm = confirm('Are You Sure You Want to Remove?')

    if(getconfirm){
        let index = todoArr.findIndex(ele => ele.todoId == removeId)

        let removeObj  = todoArr.splice(index,1)

        localStorage.setItem('todoArr',JSON.stringify(todoArr))

        ele.closest('li').remove()
        snakbar(`The Todo Item ${removeObj[0].todoItem} is removed!!!`)


    }
}

function Onedit(ele){
    let editId = ele.closest('li').id

    localStorage.setItem('editId',editId)

    let editObj = todoArr.find(ele => ele.todoId == editId)

    todoformcontrol.value = editObj.todoItem

    addtodo.classList.add('d-none')
    updatetodo.classList.remove('d-none')
}

function Onupdate(){
    let updateId = localStorage.getItem('editId')

    let updatObj = {
        todoItem : todoformcontrol.value,
        todoId : updateId
    }

    let index = todoArr.findIndex(ele => ele.todoId == updateId)

    todoArr[index] = updatObj
    localStorage.setItem('todoArr',JSON.stringify(todoArr))

    todoform.reset()

    let li = document.getElementById(updateId).firstElementChild

    li.innerText = updatObj.todoItem

    addtodo.classList.remove('d-none')
    updatetodo.classList.add('d-none')

    snakbar(`The Todo Item ${updatObj.todoItem} is updated successfully!!!`)


}



templating(todoArr)
todoform.addEventListener('submit',onsubmit)
updatetodo.addEventListener('click',Onupdate)

