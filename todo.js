let todoStore = [];
displayItem();
function addToDo() {
  let enterElement = document.querySelector("#Input-Element");
  let todoItem = enterElement.value;
  let elementDate = document.querySelector("#element-date");
  let todoDate = elementDate.value;
  todoStore.push({ item: todoItem, dueDate: todoDate });
  enterElement.value = "";
  elementDate.value = "";
  displayItem();
}
function displayItem() {
  let todoContainer = document.querySelector(".container");
  let newHTML = "";

  for (let i = 0; i < todoStore.length; i++) {
    let { item, dueDate } = todoStore[i];

    newHTML += `
  <div>
  <span> ${item} </span>
  <span> ${dueDate} </span>
  <button class="deletebutton" onclick="deleteItem(${i})">Delete</button>
  </div>`;
  }
  todoContainer.innerHTML = newHTML;
}
function deleteItem(index) {
  todoStore.splice(index, 1);
  displayItem();
}
