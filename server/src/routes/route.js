import express from "express";

const route = express.Router();
route.get("/", (req,res) => {
    res.send("Welcome to Ramesh Kaka's Digital Counter🛒");
});

export default route;
