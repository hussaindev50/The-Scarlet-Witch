

const product = JSON.parse(localStorage.getItem('selectedProduct'));

if (product) {
  document.getElementById('productDetail').innerHTML = `
    <div class="col-md-6 text-center">
      <img src="${product.image}" class="img-fluid" style="max-height: 400px; object-fit: contain;">
    </div>
    <div class="col-md-6">
      <h2 id="productTitle">${product.title}</h2>
      <p class="text-muted" id="productCategory">${product.category}</p>
      <p id="productDesc">${product.description}</p>
      <h4 class="text-success fw-bold" id="productPrice">$${product.price}</h4>
      <a href="index.html" class="btn btn-primary"><i class="fa fa-cart-plus"></i> Add to Cart</a>
      <button id="editBtn" class="btn btn-primary"><i class="fa-solid fa-pen-to-square"></i> Edit</button>
      <button class="btn btn-primary" id="deltebtn"><i class="fa-solid fa-trash"></i> Delete</button>
    </div>
  `;
} 
else {
  document.getElementById('productDetail').innerHTML = `<div class="text-center text-danger">No product selected.</div>`;
}


const modalHTML = `
<div id="editModal" class="custom-modal">
  <div class="custom-modal-content">
    <span class="close-btn">&times;</span>
    <h3>Edit Product</h3>
    <input type="text" id="editTitle" placeholder="Product Name" class="form-control mb-2">
    <input type="text" id="editCategory" placeholder="Category" class="form-control mb-2">
    <input type="number" id="editPrice" placeholder="Price" class="form-control mb-2">
    <textarea id="editDesc" placeholder="Description" class="form-control mb-2"></textarea>
    <input type="text" id="editImage" placeholder="Image URL" class="form-control mb-2">
    <button id="saveChanges" class="btn btn-success w-100 mt-2">Save Changes</button>
  </div>
</div>
`;

document.body.insertAdjacentHTML("beforeend", modalHTML);


const style = document.createElement("style");
style.innerHTML = `
.custom-modal {
  display: none;
  position: fixed;
  z-index: 1000;
  left: 0; top: 0;
  width: 100%; height: 100%;
  background-color: rgba(0,0,0,0.5);
}
.custom-modal-content {
  background: white;
  margin: 10% auto;
  padding: 20px;
  width: 350px;
  border-radius: 10px;
}
.close-btn {
  float: right;
  font-size: 22px;
  cursor: pointer;
}
`;
document.head.appendChild(style);


document.addEventListener("click", function (e) {
  if (e.target && e.target.id === "editBtn") {
    document.getElementById("editTitle").value = product.title;
    document.getElementById("editCategory").value = product.category;
    document.getElementById("editPrice").value = product.price;
    document.getElementById("editDesc").value = product.description;
    document.getElementById("editImage").value = product.image;

    document.getElementById("editModal").style.display = "block";
  }
});


document.querySelector("#editModal .close-btn").addEventListener("click", () => {
  document.getElementById("editModal").style.display = "none";
});
window.addEventListener("click", e => {
  if (e.target.id === "editModal" || e.target.id === "") {
    document.getElementById("editModal").style.display = "none";
  }
});


document.getElementById("saveChanges").addEventListener("click", () => {
  product.title = document.getElementById("editTitle").value;
  product.category = document.getElementById("editCategory").value;
  product.price = document.getElementById("editPrice").value;
  product.description = document.getElementById("editDesc").value;
  product.image = document.getElementById("editImage").value;

  localStorage.setItem('selectedProduct', JSON.stringify(product));

  document.getElementById("productTitle").textContent = product.title;
  document.getElementById("productCategory").textContent = product.category;
  document.getElementById("productPrice").textContent = `$${product.price}`;
  document.getElementById("productDesc").textContent = product.description;
  document.querySelector("#productDetail img").src = product.image;

  document.getElementById("editModal").style.display = "none";

  alert("Product updated successfully!");
});


document.addEventListener("click", function (e) {
  if (e.target && e.target.id === "deltebtn") {
    if (confirm("Are you sure you want to delete this product?")) {
      localStorage.removeItem('selectedProduct');
      alert("Product deleted successfully!");
      window.location.href = "index.html";
    }
  }
});
