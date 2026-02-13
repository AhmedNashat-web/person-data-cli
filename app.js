const fs = require("fs");

const data100 = require("./data100.js");
const yargs = require("yargs");
const { type } = require("os");

yargs.command({
  command: "add",
  describe: "to add an item",
  builder:{
    id:{
      describe:"this is id desc in add command",
      demandOption:true,
      type:"string"
    },
    fname:{
      describe:"first name",
      demandOption:true,
      type:"string"
    },
    lname:{
      describe:"last name",
      demandOption:true,
      type:"string"
    },
    age:{
      describe:"age",
      demandOption:true,
      type:"number"
    },
    city:{
      describe:"city",
      demandOption:true,
      type:"string"
    }
  },
  handler: (x) =>{
    data100.addPerson(x.id, x.fname , x.lname , x.age , x.city);
  }
})

yargs.command({
  command: "delete",
  describe: "to delete an item",
  builder: {
    id: {
      describe: "this is id desc in delete command",
      demandOption: true,
      type: "string"
    }
  },
  handler: (x)=> {
    data100.deleteData(x.id);
  }
})

yargs.command({
  command: "deleteall",
  describe: "to delete all data",
  handler: () => {
    data100.deleteAll();
  }
})

yargs.command({
  command: "read",
  describe: "to read an item",
  builder: {
    id: {
      describe: "this is id desc in read command",
      demandOption: true,
      type: "string"
    }
  },
  handler:(x)=>{
    data100.readData(x.id);
  }
})


yargs.command({
  command: "list",
  describe: "to list data",
  handler: ()=>{
    data100.listData()
  }
})

yargs.parse();