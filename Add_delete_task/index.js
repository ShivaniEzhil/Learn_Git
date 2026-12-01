const edit = document.createElement('button');
edit.textContent = 'Edit';
edit.className = 'edit-btn';

const deleteBtn = document.getElementsByClassName('delete-btn');
for(let i = 0; i < deleteBtn.length; i++){
    deleteBtn[i].after(edit.cloneNode(true));
}

//Add funtionality
const form = document.querySelector('form');
const input = document.getElementById('fruit-to-add');
const ul = document.querySelector('.fruits');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const newLi = document.createElement('li');
    newLi.className = 'fruit';

    const fruitName = input.value;
    newLi.textContent = fruitName;

    const newDeleteBtn = document.createElement('button');
    newDeleteBtn.textContent = 'x';
    newDeleteBtn.className = 'delete-btn';

    newLi.appendChild(newDeleteBtn);
    newLi.appendChild(edit.cloneNode(true));
    ul.appendChild(newLi);

    input.value = '';
})

//Delete functionality
ul.addEventListener('click', (event) => {
    if(event.target.className === 'delete-btn'){
        event.target.parentElement.remove();
    }
})