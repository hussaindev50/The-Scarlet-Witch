import { firestore, collection, addDoc, query, onSnapshot, deleteDoc, doc, updateDoc } from "./fairbase.js";

const addToCardBtn = document.getElementById("addtoCatdBtn");
const show = document.getElementById("show");

let editMode = false;
let editProductId = null;

const addProduct = async () => {
  const name = document.querySelector("#name").value.trim();
  const price = document.querySelector("#price").value.trim();
  const desc = document.querySelector("#product-des").value.trim();
  const imgURL = document.querySelector("#img").value.trim();

  if (!name || !price || !desc || !imgURL) {
    alert("Please fill all the fields.");
    return;
  }

  if (editMode && editProductId) {
   
    await updateDoc(doc(firestore, "data", editProductId), {
      name, price, desc, imgURL
    });
    alert("Product updated successfully.");
    editMode = false;
    editProductId = null;
    addToCardBtn.textContent = "Add Product";
  } else {
    
    await addDoc(collection(firestore, "data"), {
      name, price, desc, imgURL
    });
    alert("Product is saved.");
  }

  
  document.querySelector("#name").value = "";
  document.querySelector("#price").value = "";
  document.querySelector("#product-des").value = "";
  document.querySelector("#img").value = "";

  const modalEl = document.getElementById('exampleModal');
  const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
  modal.hide();
};

addToCardBtn.addEventListener("click", addProduct);

const getProducts = async () => {
  const q = query(collection(firestore, "data"));
  onSnapshot(q, (querySnapshot) => {
    show.innerHTML = "";

    querySnapshot.forEach((docSnap) => {
      const { price, name, imgURL, desc } = docSnap.data();
      const productId = docSnap.id;

      show.innerHTML += `
        <div class="col product">
          <div class="card shadow-sm border-0 h-100" style="border-radius: 12px; overflow: hidden;">
            <img src="${imgURL}" class="card-img-top" alt="Product image" style="height: 200px; object-fit: cover;">
            <div class="card-body d-flex flex-column text-center">
              <h5 class="card-title fw-bold text-primary">${name}</h5>
              <p class="card-text text-muted flex-grow-1" style="min-height: 60px;">${desc}</p>
              <p class="card-text fs-5 mb-3">
                <strong>Price:</strong> <span class="text-success">Rs. ${price}</span>
              </p>
              <div class="mt-auto d-flex justify-content-center gap-2">
                <button class="btn btn-outline-primary btn-sm edit-btn" data-id="${productId}" data-name="${name}" data-price="${price}" data-desc="${desc}" data-img="${imgURL}">Edit</button>
                <button class="btn btn-outline-danger btn-sm delete-btn" data-id="${productId}">Delete</button>
              </div>
            </div>
          </div>
        </div>
      `;
    });

    
    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-id");
        const confirmDelete = confirm("Are you sure you want to delete this product?");
        if (confirmDelete) {
          await deleteDoc(doc(firestore, "data", id));
          alert("Product deleted successfully.");

          
        }
      });
    });

  
    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const name = btn.getAttribute("data-name");
        const price = btn.getAttribute("data-price");
        const desc = btn.getAttribute("data-desc");
        const imgURL = btn.getAttribute("data-img");

        
        document.querySelector("#name").value = name;
        document.querySelector("#price").value = price;
        document.querySelector("#product-des").value = desc;
        document.querySelector("#img").value = imgURL;

       
        editMode = true;
        editProductId = id;
        addToCardBtn.textContent = "Update Product";

        const modalEl = document.getElementById('exampleModal');
        const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
        modal.show();
      });
    });
  });
};

getProducts();
