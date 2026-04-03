const services = [

{
name:"Website Development",
price:5000,
image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085"
},

{
name:"Mobile App Design",
price:3500,
image:"https://images.unsplash.com/photo-1551650975-87deedd944c3"
},

{
name:"SEO Optimization",
price:2000,
image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f"
},

{
name:"Digital Marketing",
price:2500,
image:"https://images.unsplash.com/photo-1557838923-2985c318be48"
}

];

const list = document.getElementById("service-list");
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");
const countDisplay = document.getElementById("count");

let total = 0;
let count = 0;

services.forEach(service => {

const card = document.createElement("div");
card.classList.add("card");

card.innerHTML = `
<img src="${service.image}" style="height:180px;object-fit:cover;width:100%">
<h3>${service.name}</h3>
<p class="price">₹${service.price}</p>
<button>Add Service</button>
`;

card.querySelector("button").addEventListener("click", () => {

const li = document.createElement("li");
li.textContent = `${service.name} - ₹${service.price}`;
cartItems.appendChild(li);

total += service.price;
count++;

totalDisplay.textContent = total;
countDisplay.textContent = count;

});

list.appendChild(card);

});