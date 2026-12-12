const productName = document.getElementById("productName");
const quantity = document.getElementById("quantity");
const price = document.getElementById("price");

const productError = document.getElementById("productError");
const addProductBtn = document.getElementById("addProductBtn");
const invoiceItems = document.getElementById("invoiceItems");

addProductBtn.addEventListener("click", function(){
    const name = productName.value;
    const qty = quantity.value;
    const productPrice = price.value;

    if(name === "" || qty === "" || productPrice === ""){
        productError.textContent = "Please fill in all product details.";
        return;
    }
    productError.textContent = "";

    const existingProducts = invoiceItems.querySelectorAll("tr");

    for(let item of existingProducts){
        const existingName = item.cells[0].textContent.trim().toLowerCase();
        
        if(existingName === name.trim().toLowerCase()){
            productError.textContent = "This product has already been added.";
            return;
        }
    }

const productQty = Number(qty);
const productCost = Number(productPrice);

const total = productQty * productCost;

const row = document.createElement("tr");

const productCell = document.createElement("td");
const qtyCell = document.createElement("td");
const priceCell = document.createElement("td");
const totalCell = document.createElement("td");
const actionCell = document.createElement("td");

const removeBtn = document.createElement("button");
removeBtn.textContent = "Remove";
removeBtn.classList.add("btn", "btn-danger", "btn-sm", "py-0", "px-1");

const decreaseBtn = document.createElement("button");
decreaseBtn.textContent = "-";
decreaseBtn.classList.add("btn", "btn-outline-secondary", "btn-sm", "py-0", "px-2");

const increaseBtn = document.createElement("button");
increaseBtn.textContent = "+";
increaseBtn.classList.add("btn", "btn-outline-secondary", "btn-sm", "py-0", "px-2");

const qtyText = document.createElement("span");
qtyText.textContent = productQty;
qtyText.classList.add("mx-2");

productCell.textContent = name;
priceCell.textContent = productCost.toFixed(2);
totalCell.textContent = total.toFixed(2);

qtyCell.appendChild(decreaseBtn);
qtyCell.appendChild(qtyText);
qtyCell.appendChild(increaseBtn);

increaseBtn.addEventListener("click", function(){
    const currentQty = Number(qtyText.textContent);
    qtyText.textContent = currentQty + 1;
    totalCell.textContent = (productCost * (currentQty + 1)).toFixed(2);
});

decreaseBtn.addEventListener("click", function(){
    const currentQty = Number(qtyText.textContent);
    
    if(currentQty > 1){
        qtyText.textContent = currentQty - 1;
        totalCell.textContent = (productCost* (currentQty - 1)).toFixed(2);
    }
});

actionCell.appendChild(removeBtn);

removeBtn.addEventListener("click", function(){
    row.remove();
});


row.appendChild(productCell);
row.appendChild(qtyCell);
row.appendChild(priceCell);
row.appendChild(totalCell);
row.appendChild(actionCell);

invoiceItems.appendChild(row);

productName.value = "";
quantity.value = "";
price.value = "";

const noProducts = document.getElementById("noProducts");

if(noProducts){
    noProducts.remove();
}
});