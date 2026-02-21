const customerOrder = {
    customerName: "Suresh",
    item: "Milk Packet",
    quantity: 2,
    pricePerUnit: 30
};

const totatBill = customerOrder.quantity * customerOrder.pricePerUnit;
console.log("Customer:" + customerOrder.customerName);
console.log("Ordered:" + customerOrder.item);
console.log("Total Amount:" + totatBill);
console.log(customerOrder);