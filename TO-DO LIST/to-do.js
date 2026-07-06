let todoList= JSON.parse(localStorage.getItem("list"))||[];
displayitems();//so that it displays everytime it loads

function addTodo(){
    let inputElement=document.querySelector('#to-do-input');
    let dateElement=document.querySelector('#to-do-date');
    let todoitem=inputElement.value;
    let tododate=dateElement.value;
    todoList.push({item:todoitem,dueDate:tododate});
    localStorage.setItem("list",JSON.stringify(todoList));
    inputElement.value='';
    dateElement.value='';
    displayitems();//so that it displays each time a input is entered
}
function displayitems(){
     localStorage.setItem('list',JSON.stringify(todoList))
    let containerelement=document.querySelector('.todo-container');
    let newHtml='';
    for( let i=0 ;i<todoList.length;i++){
        let {item,dueDate}=todoList[i];
        newHtml +=`
        <span id="item">${item}</span>
        <span id="date">${dueDate}</span>
        <button class="delete-button" onclick="todoList.splice(${i},1); displayitems();">DELETE</button>

            `;
    }
   containerelement.innerHTML=newHtml;
}