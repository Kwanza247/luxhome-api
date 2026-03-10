import app from "./app";
import { connectDb } from "./config/dbConnection";
connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
const PORT = process.env.PORT || 1500;

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`)
// });
