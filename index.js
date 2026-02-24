product = []

// selector
let box = document.getElementById("box")
let searchInput = document.getElementById("search")

// API Fetch
fetch("https://dummyjson.com/products")
.then((res) => res.json())
.then((data) => {
    data.products.forEach((obj)=>{product.push(obj)})
    render(product,() => {return "No result from API..."})
}).catch((error) => {
    console.log(`${error}`)
})

//  Event Lisner 
searchInput.addEventListener('input' , searchEventFunction)

// Function
function searchEventFunction() {
    let searchValue = searchInput.value;
    console.log(searchValue)
    let searchFilter = product.filter((pro) => {
        if (pro['title'].includes(searchValue)) {
            return pro
        }
    })
    render(searchFilter,() => {return "No result Found..."})
}

// Render
function render(display, displayCallBack) {
    box.innerHTML = "";
    if (display.length === 0) {
        box.innerHTML = displayCallBack();
        return;
    }
    display.forEach((data) =>{ 
        box.innerHTML += `
        <div class="card">
            <h3 class="title">${data.title}</h3>
            <img class="img" src="${data.thumbnail}">
            <p>Price: <span class="price">$${data.price}</span></p>
            <p>Rating: <span class="rating">⭐ ${data.rating}</span></p>
            <p class="description">${data.description}</p>
            <button>Add to Cart</button>
        </div>`
    });
}
render(product,() => {return "No item..."})

