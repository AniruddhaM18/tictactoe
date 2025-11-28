import "dotenv/config";
import express from "express";
import authRouter from "./routes/authRoutes.js";

const app = express();
app.use(express.json());
const PORT = 3000;

app.use("/api/v1", authRouter);

console.log("PORT") 

app.listen(PORT, () => console.log(`Server running @:${PORT}`));


// const rectangle = {
//     height: 10,
//     width: 5,
//     perimiter: 30,
//     area: 50
// }

// const rectangle2 = {
//     height: 20,
//     width: 10,
//     perimeter: 60,
//     area: 100
// }

// const rectangle3 = {
//     height: 20,
//     width: 10,
//     perimeter: 60,
//     area: 100
// }

// class Rectangle {
//     public height: number;
//     public width: number;

//     constructor(incoming_height: number, incoming_width: number) {
//         this.height = incoming_height;
//         this.width = incoming_width;
//     }
//     public area() {
//         return this.height * this.width
//     }

// }

// const rect = new Rectangle(10, 20)
// console.log(rect);
// const areaR = rect.area();
// console.log(areaR)




