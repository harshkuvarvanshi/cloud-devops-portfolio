import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("-----------------------------------");
    console.log("Cloud DevOps Portfolio API");
    console.log("-----------------------------------");
    console.log(`Server: http://localhost:${PORT}`);
    console.log(`Health: http://localhost:${PORT}/api/health`);
    console.log(`Environment: ${process.env.NODE_ENV}`);
    console.log("-----------------------------------");
});