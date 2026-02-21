import express, { Router } from "express";
import route from "./routes/route.js";
import jsonRoute from "./routes/jsonRoute.js";

const app = express();

app.use("/", route);
app.use("/json", jsonRoute);

app.get("/owner", (req, res) => {
    res.json({ "owner": "Rani Neha" });
});

app.get('/customers/:id', (req, res) => {
    const customerId = req.params.id;
    res.send(`Looking for Customer ID 50: ${customerId}`);
});

app.post('/customer', (req, res) => {
    const newCustomer = req.body;
    console.log('New Customer:', newCustomer);
    res.status(201).json({
    })
});

app.listen(5001, () => {
    console.log("🚀Counter Running at port 5001");
});