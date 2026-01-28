// import express from "express";
// import authRoute from "./routes/auth.route.js";

// const app = express();

// app.use(express.json());
// app.use(authRoute);

// export default app;


import express from "express";
import cors from "cors";
import authRoute from "./routes/auth.route.js";
import userRoute from "./routes/user.route.js";
import prasaranaRoute from "./routes/prasarana.route.js"
import peminjamanRoute from "./routes/peminjaman.route.js"
import pengumumanRoute from "./routes/pengumuman.route.js"



const app = express(  );
app.use(cors());
app.use(express.json());

app.use("/auth", authRoute);
app.use("/users", userRoute);
app.use("/prasarana", prasaranaRoute);
app.use("/peminjaman", peminjamanRoute);
app.use("/pengumuman", pengumumanRoute);

export default app;
