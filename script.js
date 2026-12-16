const productName = document.getElementById("productName");
const quantity = document.getElementById("quantity");
const price = document.getElementById("price");

const printError = document.getElementById("printError");
const productError = document.getElementById("productError");
const addProductBtn = document.getElementById("addProductBtn");
const invoiceItems = document.getElementById("invoiceItems");
const subtotal = document.getElementById("subtotal");
const discount = document.getElementById("discount");
const discountAmount = document.getElementById("discountAmount");
const finalTotal = document.getElementById("finalTotal");
const receiptDiscountAmount = document.getElementById("receiptDiscountAmount");
const receiptDiscount = document.getElementById("receiptDiscount");


const newInvoiceBtn = document.getElementById("newInvoiceBtn");

const receiptBusinessName = document.getElementById("receiptBusinessName");
const receiptBusinessPhone = document.getElementById("receiptBusinessPhone");
const receiptBusinessAddress = document.getElementById("receiptBusinessAddress");

const receiptCustomerName = document.getElementById("receiptCustomerName");
const receiptCustomerPhone = document.getElementById("receiptCustomerPhone");
const receiptCustomerAddress = document.getElementById("receiptCustomerAddress");

const businessName = document.getElementById("businessName");
const businessPhone = document.getElementById("businessPhone");
const businessAddress = document.getElementById("businessAddress");

const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const customerAddress = document.getElementById("customerAddress");

const invoiceNo = document.getElementById("invoiceNo");
const invoiceDate = document.getElementById("invoiceDate");
const receiptDate = document.getElementById("receiptDate");

const currentDate = new Date();
const formattedDate = currentDate.getFullYear() + "-" +
String(currentDate.getMonth() + 1).padStart(2, "0") + "-" +
String(currentDate.getDate()).padStart(2, "0");

invoiceDate.value = formattedDate;

const printBtn = document.getElementById("printBtn");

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

function showProductMessage(message, type){
    productError.textContent = message;
    productError.className = "alert py-2 alert-" + type;
}

function showPrintMessage(message, type){
    printError.innerHTML = message;
    printError.className = "alert alert-danger py-2";
}

function calculateDiscount(){
    const subtotalValue = Number(subtotal.textContent);
    const discountValue = Number(discount.value);

    const discountTotal = (subtotalValue * discountValue) / 100;
    const finalAmount = subtotalValue - discountTotal;

    discountAmount.textContent = discountTotal.toFixed(2);
    finalTotal.textContent = finalAmount.toFixed(2);

    receiptDiscount.textContent = "Discount (" + discountValue + "%):";
    receiptDiscountAmount.textContent = discountTotal.toFixed(2);
}

discount.addEventListener("input", function(){
    
   if(Number(discount.value) > 100){
    discount.value = 100;
   } 

   if(Number(discount.value) < 0){
    discount.value = 0;
   }
    
    calculateDiscount();
});

addProductBtn.addEventListener("click", function(){
    const name = productName.value;
    const qty = quantity.value;
    const productPrice = price.value;

    if(name.trim() === ""){
        showProductMessage("Please enter the product name.", "danger");
        return;
    }
    if(qty === ""){
        showProductMessage("Please enter the quantity.", "danger");
        return;
    }
    if(!Number.isInteger(Number(qty)) || Number(qty) < 1){
        showProductMessage("Quantity must be a whole number of at least 1.", "danger");
        return;
    }
    if(productPrice === ""){
        showProductMessage("Please enter the price.", "danger");
        return;
    }
    if(!Number.isFinite(Number(productPrice)) || Number(productPrice) <= 0){
        showProductMessage("Price must be greater than 0.", "danger");
        return;
    }

    const existingProducts = invoiceItems.querySelectorAll("tr");

    for(let item of existingProducts){
        const existingName = item.cells[0].textContent.trim().toLowerCase();
        
        if(existingName === name.trim().toLowerCase()){
            showProductMessage(name.trim() + " is already added in the invoice.", "danger");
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
removeBtn.classList.add("btn", "remove-btn", "btn-sm", "py-0", "px-1");

const decreaseBtn = document.createElement("button");
decreaseBtn.textContent = "-";
decreaseBtn.classList.add("btn", "btn-outline-secondary", "btn-sm", "py-0", "px-2", "quantity-btn");

const increaseBtn = document.createElement("button");
increaseBtn.textContent = "+";
increaseBtn.classList.add("btn", "btn-outline-secondary", "btn-sm", "py-0", "px-2", "quantity-btn");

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

    if(invoiceItems.querySelectorAll("tr:not(#noProducts)").length === 0){
        invoiceItems.innerHTML = `
        <tr id="noProducts">
            <td colspan="5" class= "text-center text-muted">No products added yet</td> 
        </tr> `
    }
    calculateSubtotal();
});


row.appendChild(productCell);
row.appendChild(qtyCell);
row.appendChild(priceCell);
row.appendChild(totalCell);
row.appendChild(actionCell);

invoiceItems.appendChild(row);

calculateSubtotal();

showProductMessage(name.trim() + " added to the invoice.", "success");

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

        calculateDiscount();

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
        productError.className = "alert py-2 d-none";
        printError.textContent = "";
        printError.className = "alert py-2 d-none";



        invoiceDate.value = formattedDate;
        updateReceiptDate();

        invoiceCount++;
        invoiceNo.textContent = "INV-" + String(invoiceCount).padStart(3, "0");
    }
});

function isValidPhone(phone){
    const cleanedPhone = phone.replace(/[\s-]/g, "");

    return /^(03\d{9}|\+923\d{9}|00923\d{9})$/.test(cleanedPhone);
}

function isValidName(name){
   const value = name.trim();

    return /^[a-zA-Z\s.'&()-]+(?:\s+\d+)?$/.test(value);
}

printBtn.addEventListener("click", function(){
    console.log("print button clicked");
    
    let errors = [];

    if(businessName.value.trim() === "" ||
        businessPhone.value.trim() === "" ||
        businessAddress.value.trim() === "") {
            errors.push("- Fill in complete business detail.");
        }

    if(customerName.value.trim() === "" ||
        customerPhone.value.trim() === "" ||
        customerAddress.value.trim() === "") {
           errors.push("- Fill in complete customer detail.");
        }
        console.log(isValidName(businessName.value), businessName.value);
    if(businessName.value.trim() !== "" && !isValidName(businessName.value)){
        errors.push("- Enter a valid business name.");
    }

    if(customerName.value.trim() !== "" && !isValidName(customerName.value)){
        errors.push("- Enter a valid business name.");
    }

    if(businessPhone.value.trim() !== "" && !isValidPhone(businessPhone.value)){
            errors.push("- Enter a valid business phone number.");
        }

    if(customerPhone.value.trim() !== "" && !isValidPhone(customerPhone.value)){
            errors.push("- Enter a valid customer phone number.");
        }

    if(invoiceItems.querySelectorAll("tr:not(#noProducts)").length === 0){
        errors.push("- Add at least one product.");
    }

    if(errors.length > 0){
        errors.unshift("Please fix these before printing:");
        showPrintMessage(errors.join("<br>"));
        return;
    }

    printError.textContent = "";
    printError.className = "alert py-2 d-none";

    window.print();
});

businessName.addEventListener("input", function(){
    receiptBusinessName.textContent = businessName.value;
});

businessPhone.addEventListener("input", function(){
    receiptBusinessPhone.textContent = businessPhone.value;
});

businessAddress.addEventListener("input", function(){
    receiptBusinessAddress.textContent = businessAddress.value;
});

customerName.addEventListener("input", function(){
    receiptCustomerName.textContent = customerName.value;
});

customerPhone.addEventListener("input", function(){
    receiptCustomerPhone.textContent = customerPhone.value;
});

customerAddress.addEventListener("input", function(){
    receiptCustomerAddress.textContent = customerAddress.value;
});

function updateReceiptDate(){
    const date = new Date(invoiceDate.value + "T00:00:00");

    receiptDate.textContent = date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

invoiceDate.addEventListener("change", updateReceiptDate);
updateReceiptDate();