const mongoose = require("mongoose");
const Chat = require('./models/chat.js')


main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

Chat.insertMany([
  {
    from: "arjun",
    to: "meena",
    message: "Project files are uploaded",
    created_at: new Date()
  },
  {
    from: "suresh",
    to: "kavya",
    message: "Meeting postponed to tomorrow",
    created_at: new Date()
  },
  {
    from: "rohan",
    to: "nikita",
    message: "Can you share the notes?",
    created_at: new Date()
  },
  {
    from: "manoj",
    to: "priya",
    message: "Lunch break at 2 PM",
    created_at: new Date()
  },
  {
    from: "akash",
    to: "poonam",
    message: "Server is down, please check",
    created_at: new Date()
  },
  {
    from: "vinay",
    to: "shruti",
    message: "Interview scheduled for Monday",
    created_at: new Date()
  },
  {
    from: "deepak",
    to: "neha",
    message: "Payment completed",
    created_at: new Date()
  },
  {
    from: "amit",
    to: "rhea",
    message: "Your certificate is ready",
    created_at: new Date()
  }
]);


