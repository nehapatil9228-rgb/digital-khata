import {Router} from "express";

const route = Router();
route.get("/", (req,res) =>{
    res.json({
        "shop": "Open",
        "counter":"Replies in json",
        "to": "customers"
        });
});

route.post("/", (req,res) =>{
    res.status(200).json({"messsage":"Counter has its first request"});
});

route.put("/", (req,res) =>{
    res.status(200).json({"messsage":"Counter has a request for updating"});
});

route.delete("/", (req,res) =>{
    res.status(200).json({"messsage":"Counter has a request for deleting"});
});

export default route;
