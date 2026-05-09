const express = require("express");
const cors = require("cors");
const path = require("path");

const admin = require("firebase-admin");

const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const app = express();

/* =========================
   MIDDLEWARE
========================= */

app.use(cors());
app.use(express.json());

/* =========================
   FRONTEND STATIC FILES
========================= */

app.use(express.static(path.join(__dirname, "../frontend")));

/* =========================
   HOME PAGE
========================= */

app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "../frontend/index.html")
    );

});

/* =========================
   USER PAGE
========================= */

app.get("/user", (req, res) => {

    res.sendFile(
        path.join(__dirname, "../frontend/user.html")
    );

});

/* =========================
   ADMIN PAGE
========================= */

app.get("/admin", (req, res) => {

    res.sendFile(
        path.join(__dirname, "../frontend/admin.html")
    );

});

/* =========================
   SIGNUP API
========================= */

app.post("/signup", async (req, res) => {

    try {

        const { email, password } = req.body;

        const userRecord = await admin.auth().createUser({

            email: email,
            password: password

        });

        return res.json({

            message: "Signup successful",
            uid: userRecord.uid

        });

    }
    catch (error) {

        console.log(error);

        return res.status(500).json({

            error: error.message

        });

    }

});

/* =========================
   LOGIN API
========================= */

app.post("/login", async (req, res) => {

    try {

        const { email } = req.body;

        // CHECK IF USER EXISTS
        const user = await admin.auth().getUserByEmail(email);

        if (!user) {

            return res.status(401).json({

                error: "User not found"

            });

        }

        /* =========================
           ADMIN LOGIN
        ========================= */

        if (email === "konasaitharun08@gmail.com") {

            return res.json({

                role: "admin"

            });

        }

        /* =========================
           NORMAL USER LOGIN
        ========================= */

        return res.json({

            role: "user"

        });

    }
    catch (error) {

        console.log(error);

        return res.status(401).json({

            error: "Invalid credentials"

        });

    }

});

/* =========================
   SERVER
========================= */

const PORT = 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on http://localhost:${PORT}`
    );

});