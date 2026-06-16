// API

require("dotenv").config();

const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();

// allow app to call api, prevent cross-origin request blocking
app.use(cors());

const PORT = process.env.PORT;

// Build auth header to authenticate every request to the API
const authHeader = "Basic " + Buffer.from(`${process.env.RAVELRY_ACCESS_KEY}:${process.env.RAVELRY_PERSONAL_KEY}`).toString("base64");

// Route definition
app.get("/patterns/search", async (req, res) => {

    // read query params form URL or default to empty string
    const query = req.query.query || "";
    const page = req.query.page || 1;

    try {
        const ravelryResponse = await fetch(`https://api.ravelry.com/patterns/search.json?query=${encodeURIComponent(query)}&page=${(page)}&page_size=20`, 
        {
            headers: {
                "Authorization": authHeader,
            },
        }
    );

    if (!ravelryResponse.ok) {
        // Ravelry API errors
        return res.status(ravelryResponse.status).json({
            error: "Ravelry API error",
        });
    }

    const data = await ravelryResponse.json();

    // Return the data from Ravelry API to the client
    res.json(data);

    } catch (error) {
        // Server and connection errors
        console.error("Error calling Ravelry API:", error);
        res.status(500).json({ 
            error: "Something went wrong" 
        });
    }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});