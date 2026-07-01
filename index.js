const express = require("express");
const app = express();
const cors = require("cors");
const {initializeDatabase} = require("./db/db.connect");
const Event = require("./models/event.models");

 app.use(express.json());
 app.use(cors());

initializeDatabase();
//Create
async function createEvent(newEvent){
    try{
        const event = new Event(newEvent);
        const savedEvent = await event.save();
        return savedEvent;
    }catch(error){
        throw error;
    }
}

// POST API
app.post("/events", async(req,res)=>{
    try{
        const eventSaved = await createEvent(req.body);

        res.status(201).json({
            message:"Event added Successfully.",
            event:eventSaved
        });

    }catch(error){
        res.status(500).json({
            error:"Failed to add event."
        });
    }
});

//get All
async function readAllEvents(){
    try{
        const events = await Event.find();
        return events;
    }catch(error){
        throw error;
    }
}

app.get("/events", async(req,res)=>{
    try{

        const events = await readAllEvents();

        if(events.length != 0){
            res.json(events);
        }else{
            res.status(404).json({
                error:"Event Not Found."
            });
        }

    }catch(error){
        res.status(500).json({
            error:"Error Occurred while Fetching Data"
        });
    }
});

//get By id
async function readEventById(eventId){
    try{
        const event = await Event.findById(eventId);
        return event;
    }catch(error){
        throw error;
    }
}

app.get("/events/:eventId", async(req,res)=>{
    try{
        const event = await readEventById(req.params.eventId);

        if(event){
            res.json(event);
        }else{
            res.status(404).json({error:"Event Not Found"});
        }

    }catch(error){
        res.status(500).json({error:"Error Occurred"});
    }
});


const PORT= 3000;
app.listen(PORT,()=>{
    console.log(`Server Started on ${PORT}`);
});
