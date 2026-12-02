const newInput = document.createElement('input');
newInput.type = 'text';
newInput.placeholder = 'Enter fruit description';
newInput.id = 'description';

const form = document.getElementsByTagName('form')[0];
form.insertBefore(newInput, form.children[2]);

//show fruit description
const form1 = document.querySelector('form');
form1.addEventListener('submit', function (event) {
    event.preventDefault();
    const fruitDescription = document.getElementById('description');
    const fruitInput = fruitDescription.value;
    const fruitName = document.getElementsByClassName('fruit');
    const descriptionInput = fruitName.value;

    const newLi = document.createElement('li');
    newLi.className = 'fruit';
    newLi.appendChild(document.createTextNode(descriptionInput));

    const newParagraph = document.createElement('p');
    newParagraph.style.fontStyle = 'italic';
    newParagraph.appendChild(document.createTextNode(fruitInput));

    // Create delete button
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'x';
    deleteButton.className = 'delete-btn';

    // Append description and delete button
    newLi.appendChild(newParagraph);
    newLi.appendChild(deleteButton);

    // Add new fruit to the existing fruit list
    const fruitList = document.querySelector('.fruits');
    fruitList.appendChild(newLi);

    // Clear input fields
    fruitName.value = '';
    fruitDescription.value = '';
})
