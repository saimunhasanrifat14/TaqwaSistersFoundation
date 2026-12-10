const path = require("node:path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const app = require("./app");
const { connectDB } = require("./database/db");

const port = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });

    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        console.error(
          `Port ${port} is already in use. Stop the existing Node process first.`
        );
      } else {
        console.error("Express server error:", error.message);
      }
      process.exitCode = 1;
    });

    process.on("SIGINT", () => {
      server.close(() => process.exit(0));
    });
  } catch (error) {
    console.error(
      `Server was not started because the database connection failed: ${error.message}`
    );
    process.exit(1);
  }
};

startServer();