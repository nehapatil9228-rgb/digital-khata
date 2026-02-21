const sqlLedger = [
    { id: 1, name: "suresh", debt: 500 },
    { id: 2, name: "mahesh", debt: 200 }

];

const mongoCatalogue = [
    { name: "Lux", brand: "Unilever" },
    { name: "Basmati Rice", weight: "5kg", type: "premium" }
];

console.table(sqlLedger);
console.log(mongoCatalogue);