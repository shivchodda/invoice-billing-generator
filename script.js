const productName = document.getElementById("productName");
const quantity = document.getElementById("quantity");
const price = document.getElementById("price");

const productError = document.getElementById("productError");
const addProductBtn = document.getElementById("addProductBtn");
const invoiceItems = document.getElementById("invoiceItems");
const subtotal = document.getElementById("subtotal");
const discount = document.getElementById("discount");
const discountAmount = document.getElementById("discountAmount");
const finalTotal = document.getElementById("finalTotal");

const newInvoiceBtn = document.getElementById("newInvoiceBtn");

const businessName = document.getElementById("businessName");
const businessPhone = document.getElementById("businessPhone");
const businessAddress = document.getElementById("businessAddress");

const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const customerAddress = document.getElementById("customerAddress");

const invoiceNo = document.getElementById("invoiceNo");
const invoiceDate = document.getElementById("invoiceDate");

const currentDate = new Date();
const formattedDate = currentDate.getFullYear() + "-" +
String(currentDate.getMonth() + 1).padStart(2, "0") + "-" +
String(currentDate.getDate()).padStart(2, "0");

invoiceDate.value = formattedDate;

let invoiceCount = 1;
invoiceNo.textContent = "INV-" + String(invoiceCount).padStart(3, "0");

function  calculateSubtotal(){
    let subtotalValue = 0;

    const allRows = invoiceItems.querySelectorAll("tr");

    for(let item of allRows){
        if(item.id !== "noProducts"){
        subtotalValue += Number(item.cells[3].textContent);
        }
    }
    subtotal.textContent = subtotalValue.toFixed(2);
    calculateDiscount();
}

function calculateDiscount(){
    const subtotalValue = Number(subtotal.textContent);
    const discountValue = Number(discount.value);

    const discountTotal = (subtotalValue * discountValue) / 100;
    const finalAmount = subtotalValue - discountTotal;

    discountAmount.textContent = discountTotal.toFixed(2);
    finalTotal.textContent = finalAmount.toFixed(2);
}

discount.addEventListener("input", function(){
    calculateDiscount();
});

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
    calculateSubtotal();
});

decreaseBtn.addEventListener("click", function(){
    const currentQty = Number(qtyText.textContent);
    
    if(currentQty > 1){
        qtyText.textContent = currentQty - 1;
        totalCell.textContent = (productCost* (currentQty - 1)).toFixed(2);
        calculateSubtotal();
    }
});

actionCell.appendChild(removeBtn);

removeBtn.addEventListener("click", function(){
    row.remove();
    calculateSubtotal();
});


row.appendChild(productCell);
row.appendChild(qtyCell);
row.appendChild(priceCell);
row.appendChild(totalCell);
row.appendChild(actionCell);

invoiceItems.appendChild(row);

calculateSubtotal();

productName.value = "";
quantity.value = "";
price.value = "";

const noProducts = document.getElementById("noProducts");

if(noProducts){
    noProducts.remove();
}
});

newInvoiceBtn.addEventListener("click", function(){
    const reset = confirm("Are you sure, you want to start a new invoice?");

    if(reset){
        invoiceItems.innerHTML = `
        <tr id="noProducts">
        <td colspan="5" class="text-center text-muted">No products added yet</td>
        </tr>`;

        discount.value = 0;
        subtotal.textContent = "0.00";
        discountAmount.textContent = "0.00";
        finalTotal.textContent = "0.00";

        businessName.value = "";
        businessPhone.value = "";
        businessAddress.value = "";

        customerName.value = "";
        customerPhone.value = "";
        customerAddress.value = "";

        productName.value = "";
        quantity.value = "";
        price.value = "";
        productError.textContent = "";

        invoiceDate.value = formattedDate;

        invoiceCount++;
        invoiceNo.textContent = "INV-" + String(invoiceCount).padStart(3, "0");
    }
})