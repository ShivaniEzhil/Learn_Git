function initialize() { 
    const ul = document.querySelector('ul');
    ul.innerHTML = '';
    const usersList = JSON.parse(localStorage.getItem("usersList")) || [];

    usersList.forEach(user => {
        display(user);
    });
}

function handleFormSubmit(event) {
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    const phone = event.target.phone.value;

    const user = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone
    };

    const usersList = JSON.parse(localStorage.getItem("usersList")) || [];
    usersList.push(user);
    localStorage.setItem("usersList", JSON.stringify(usersList));
    display(user);
}

function display(user) {
    const li = document.createElement("li");
    const ul = document.querySelector("ul");

    li.textContent = `Name: ${user.name}, Email: ${user.email}, Phone: ${user.phone}`;

    const delete_btn = document.createElement("button");
    delete_btn.textContent = "Delete";

    delete_btn.addEventListener("click", function(){
        deleteData(user.id);
    })

    li.appendChild(delete_btn);
    ul.appendChild(li);
}

function deleteData(id) {
    let usersList = JSON.parse(localStorage.getItem("usersList")) || [];
    const updatedUsersList = []
    for(let i =0; i<usersList.length; i++){
        if(usersList[i].id !== id){
            updatedUsersList.push(usersList[i]);
        }
    }  
    localStorage.setItem("usersList", JSON.stringify(updatedUsersList));
    li.remove();  
}