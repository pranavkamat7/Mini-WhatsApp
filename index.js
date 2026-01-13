const express = require("express");
const mongoose = require("mongoose");
const app = express();
const path = require('path')
const Chat = require('./models/chat.js')
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'/views'))
const methodOverride = require('method-override')
app.use(methodOverride('_method'))

app.use(express.urlencoded({extended: true}))

app.use(express.static(path.join(__dirname,'/public')))

main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

app.get("/", (req, res) => {
  res.send("working..");
});

//index route

app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
//   console.log(chats)
  res.render('index.ejs',{chats});
});

app.get("/chats/new", (req, res) => {
  res.render('new.ejs');
});


app.post("/chats", async (req, res) => {
  let {from , to , message} =  req.body
  let newChat = new Chat({
    from : from,
    to, to,
    message: message,
    created_at: new Date()
  }) 
  newChat.save().then(()=>{
    console.log('Chat saved..')
  })
  .catch((err) => console.log(err));
  res.redirect('/chats');
});

app.get("/chats/:id/edit", async (req, res) => {
    let {id} = req.params;
    let chat = await Chat.findById(id);
  res.render('edit.ejs',{chat});
});

app.put("/chats/:id",async (req, res) => {
    let {id} = req.params;
    let {message} = req.body;
    await Chat.findByIdAndUpdate(id,{message:message},{runValidators: true})
    res.redirect('/chats');
});

app.delete("/chats/:id", async (req, res) => {
    let {id} = req.params;
    await Chat.findByIdAndDelete(id)
    res.redirect('/chats');
});


app.listen("8080", () => {
  console.log("Server is listning...");
});
