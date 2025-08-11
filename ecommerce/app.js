// const add = document.querySelector('.add');

// const loader = document.getElementById('loader');

// let allProducts = [];

// const showLoader = () => loader.style.display = 'block';


// const hideLoader = () => loader.style.display = 'none';

// const renderProducts = (products) => {
//   add.innerHTML = '';

//   if (products.length === 0) {
//     add.innerHTML = `<div class="col-12 text-center text-danger">No products found.</div>`;
//     return;
//   }

 
//   products.forEach((product) => {
//   const div = document.createElement('div');
//   div.classList.add('col-md-4', 'mb-4');

//   div.innerHTML = `
//     <div class="card h-100 shadow-sm product-card" data-id="${product.id}">
//       <img src="${product.image}" class="card-img-top p-3" style="height: 250px; object-fit: contain;" alt="${product.title}">
//       <div class="card-body d-flex flex-column">
//         <h6 class="card-title">${product.category.slice(0, 40)}...</h6>
//         <p class="card-text text-muted">${product.description.slice(0, 50)}...</p>
//         <p class="card-text text-success fw-bold">$${product.price}</p>
//         <a  href="as.html" class="btn btn-primary mt-auto"><i class="fa fa-cart-plus" target = "_blank"></i> View Details</a>
//       </div>
//     </div>
//   `;
//   add.appendChild(div);
// });


// document.addEventListener('click', (e) => {
//   if (e.target.closest('.product-card')) {
//     const id = e.target.closest('.product-card').dataset.id;
//     const selectedProduct = allProducts.find(p => p.id == id);
//     localStorage.setItem('selectedProduct', JSON.stringify(selectedProduct));
//     window.location.href = "product.html";
//   }
// });

// };

// const fetchData = async () => {
//   showLoader();
//   try {
//     const res = await fetch('https://fakestoreapi.com/products');
//     const data = await res.json();
//     allProducts = data;
//     renderProducts(allProducts);

//     console.log(data);
    
//   } catch (err) {
//     add.innerHTML = `<div class="text-danger text-center">Failed to load products.</div>`;
//   } finally {
//     hideLoader();
//   }
// };


// fetchData();



const loader = document.getElementById('loader');

const womenContainer = document.getElementById('women-collection');
const menContainer = document.getElementById('men-collection');
const jewelleryContainer = document.getElementById('jewellery-collection');

let allProducts = [];

const showLoader = () => loader.style.display = 'block';
const hideLoader = () => loader.style.display = 'none';

function renderCategoryProducts(products, container) {
  container.innerHTML = '';

  if (products.length === 0) {
    container.innerHTML = `<div class="col-12 text-center text-danger">No products found.</div>`;
    return;
  }

  products.forEach((product) => {
    const div = document.createElement('div');
    div.classList.add('col-md-4', 'mb-4');

    div.innerHTML = `
      <div class="card h-100 shadow-sm product-card" data-id="${product.id}">
        <img src="${product.image}" class="card-img-top p-3" style="height: 250px; object-fit: contain;" alt="${product.title}">
        <div class="card-body d-flex flex-column">
          <h6 class="card-title">${product.title.slice(0, 40)}...</h6>
          <p class="card-text text-muted">${product.description.slice(0, 50)}...</p>
          <p class="card-text text-success fw-bold">$${product.price}</p>
          <a href="as.html" class="btn btn-primary mt-auto"><i class="fa fa-cart-plus"></i> View Details</a>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

document.addEventListener('click', (e) => {
  if (e.target.closest('.product-card')) {
    const id = e.target.closest('.product-card').dataset.id;
    const selectedProduct = allProducts.find(p => p.id == id);
    localStorage.setItem('selectedProduct', JSON.stringify(selectedProduct));
    window.location.href = "product.html";
  }
});

const fetchData = async () => {
  showLoader();
  try {
    const res = await fetch('https://fakestoreapi.com/products');
    const data = await res.json();
    allProducts = data;

    // Filtering categories
    const womenProducts = allProducts.filter(p => p.category === "women's clothing");
    const menProducts = allProducts.filter(p => p.category === "men's clothing");
    const jewelleryProducts = allProducts.filter(p => p.category === "jewelery");

    // Render per category
    renderCategoryProducts(womenProducts, womenContainer);
    renderCategoryProducts(menProducts, menContainer);
    renderCategoryProducts(jewelleryProducts, jewelleryContainer);

  } catch (err) {
    womenContainer.innerHTML = menContainer.innerHTML = jewelleryContainer.innerHTML =
      `<div class="text-danger text-center">Failed to load products.</div>`;
  } finally {
    hideLoader();
  }
};

fetchData();
