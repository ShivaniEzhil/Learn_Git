console.log('I love git');

// Write your code below:
const header = document.getElementById('header')
const fruit = document.getElementById('main-heading')
const basket = document.getElementById('basket-heading')
const paragraph = document.getElementById('thanks')
header.style.backgroundColor = 'green'
fruit.style.color = 'orange'
header.style.borderBottom = ' 3px solid orange'
fruit.textContent = 'Fruit World'             // Change the text content of the fruit heading to "Fruit World"
basket.style.color = 'green'
paragraph.innerHTML = '<p>Please visit us again</p>'    // Change or Add the inner HTML



// Write your code below:
const col = document.getElementsByClassName('fruit');
col[2].style.backgroundColor = 'yellow';

for (let i = 0; i < col.length; i++){
    col[i].style.fontWeight = 'bold'
}



// Write your code below:
const tag = document.getElementsByTagName('li')
tag[4].style.color = 'red'

for (let i = 0; i < tag.length; i++){
    tag[i].style.fontStyle = 'italic'
}



// Write the code as shown in the video below:
const heading = document.querySelector('#main-heading');
heading.style.textAlign = 'right';

const fruits = document.querySelector('.fruits');
fruits.style.backgroundColor = 'gray';
fruits.style.padding = '30px';
fruits.style.margin = '30px';
fruits.style.width = '50%';
fruits.style.borderRadius = '5px';
fruits.style.listStyleType = 'None';

const odd = document.querySelectorAll('.fruit:nth-child(odd)');
for (let i = 0; i < odd.length; i++){
    odd[i].style.backgroundColor = 'lightgray';
}


// Write answer to the questions asked below:
const basket = document.querySelector('#basket-heading');
basket.style.color = 'brown';

const even = document.querySelectorAll('.fruit:nth-child(even)');
for (let i = 0; i < even.length; i++){
    even[i].style.color = 'white'
    even[i].style.backgroundColor = 'brown'
}


const fruitItems = document.querySelectorAll('.fruit');
for (let i = 0; i < fruitItems.length; i++){
    fruitItems[i].style.margin = '10px';
    fruitItems[i].style.padding = '10px';
    fruitItems[i].style.borderRadius = '5px';
}


// Write your code below:
const divs = document.getElementsByTagName('div');
const firstDiv = divs[0];

const h3 = document.createElement('h3');
const texth3 = document.createTextNode('Buy high quality organic fruits online');

h3.appendChild(texth3);

firstDiv.appendChild(h3);
h3.style.fontStyle = 'italic';

const secondDiv = divs[1];
const fruit = document.createElement('p');
const textfruit = document.createTextNode('Total fruits: 4')

fruit.appendChild(textfruit);

const ul = document.querySelector('.fruits');
secondDiv.insertBefore(fruit, ul);

fruit.id = 'fruits-total';