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