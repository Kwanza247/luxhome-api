import app from "./app";
import { connectDb } from "./config/dbConnection";

const PORT = process.env.PORT || 1500;

connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`)
// });
