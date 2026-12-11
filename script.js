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

productCell.textContent = name;
qtyCell.textContent = productQty;
priceCell.textContent = productCost.toFixed(2);
totalCell.textContent = total.toFixed(2);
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

const noProducts = document.getElementById("noProducts");

if(noProducts){
    noProducts.remove();
}
});