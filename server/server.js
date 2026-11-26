const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const PassRequest = require("./models/PassRequest");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

/* APPLY PASS */

app.post("/apply-pass", async (req, res) => {

    try {

        const newPass = new PassRequest({

            ...req.body,

            status: hodDNDMode
    ? "Pending at Incharge HOD"
    : "Pending at HOD"

        });

        await newPass.save();

        res.send("Pass Request Saved Successfully");

    }

    catch (error) {

        console.log(error);

        res.send("Error Saving Pass Request");

    }

});

/* GET ALL PASSES */

app.get("/all-passes", async (req, res) => {

    try {

        const passes = await PassRequest.find().sort({
            createdAt: -1
        });

        res.json(passes);

    }

    catch (error) {

        console.log(error);

        res.send("Error Fetching Passes");

    }

});

/* HOD APPROVAL */

app.put("/approve-pass/:id", async (req, res) => {

    try {

        await PassRequest.findByIdAndUpdate(

            req.params.id,

            {
                status: "Pending at Hostel Manager"
            }

        );

        res.send("Forwarded To Hostel Manager");

    }

    catch (error) {

        console.log(error);

        res.send("Error Approving");

    }

});

/* HOSTEL APPROVAL */

app.put("/hostel-approve/:id", async (req, res) => {

    try {

        await PassRequest.findByIdAndUpdate(

            req.params.id,

            {
                status: "Ready To Leave"
            }

        );

        res.send("Student Ready To Leave");

    }

    catch (error) {

        console.log(error);

        res.send("Error Approving");

    }

});
let hodDNDMode = false;

/* TOGGLE DND */

app.put("/toggle-dnd", (req, res) => {

    hodDNDMode = !hodDNDMode;

    res.json({

        dnd: hodDNDMode

    });

});

/* INCHARGE HOD APPROVAL */

app.put("/incharge-approve/:id", async (req, res) => {

    try {

        await PassRequest.findByIdAndUpdate(

            req.params.id,

            {
                status: "Pending at Hostel Manager"
            }

        );

        res.send("Forwarded To Hostel Manager");

    }

    catch (error) {

        res.send("Error Approving");

    }

});
/* REJECT PASS */

app.put("/reject-pass/:id", async (req, res) => {

    try {

        await PassRequest.findByIdAndUpdate(

            req.params.id,

            {
                status: "Rejected"
            }

        );

        res.send("Pass Rejected");

    }

    catch (error) {

        console.log(error);

        res.send("Error Rejecting");

    }

});

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});