let count = 0;
const counter = document.querySelector('.counter');
const minus = document.querySelector('.minus');
const reset = document.querySelector('.reset');
const plus = document.querySelector('.plus');
plus.addEventListener('click', function() {
    count = count + 1;
    counter.textContent = count;
});

minus.addEventListener('click', function() {
    if (count > 0) {
    count = count - 1;
    counter.textContent = count;
    }
});

reset.addEventListener('click', function(){
    count = 0;
    counter.textContent = count;
})

const btn = document.querySelector('.btn');
const output = document.querySelector('.user-data');

btn.addEventListener('click', async function (){
    fetch('https://jsonplaceholder.typicode.com/users');
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await res.json();
    console.log(data);
    output.textContent = 'Loading';
   const display = data.map((user) => {
        return` <div class="details">
                <h3 class="name">Name: ${user.name}</h3>
                <p class="username">Username: ${user.username}</p>
                <p class="email">Email: ${user.email}</p>
                <p class="address">Address: ${user.address}</p>
            </div>
        </div>
        `;
    }); 
     output.textContent = '';
output.innerHTML = display;
});

const dark = document.getElementById('dark');
const img = document.querySelector('img');

img.addEventListener('click', function() {
    if (dark.disabled) {
        dark.disabled = false;
    } else {
        dark.disabled = true;
    }
});