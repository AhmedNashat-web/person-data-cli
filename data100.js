const fs = require("fs");
const addPerson = (id , fname , lname , age , city) =>{
    const allData = loadInfo()
    const duplicatedData = allData.filter((obj)=>{
        return obj.id === id;
    })
    if(duplicatedData.length == 0){
        allData.push({
            id: id,
            fname: fname,
            lname,
            age: age,
            city: city
        })
    }
    else{
        console.log("ERROR DUPLICATED DATA");
    }
    saveData(allData);
}

const loadInfo = ()=>{
    try{
        const dataJson = fs.readFileSync("data15.json".toString());
        return JSON.parse(dataJson);
    }
    catch{
        return []
    }
}

const saveData = (allData) =>{
    const allDataJson = JSON.stringify(allData);
    fs.writeFileSync("data15.json" , allDataJson);
}

const deleteData = (id)=>{
    const allData = loadInfo()
    const dataToKeep = allData.filter((obj)=>{
        return obj.id !== id;
    })
    saveData(dataToKeep);
}

const deleteAll = () => {
    saveData([]);
    console.log("All data deleted successfully");
}

const readData = (id)=>{
    const allData = loadInfo()
    const itemNeeded = allData.find((obj)=>{
        return obj.id == id;
    })
    if(itemNeeded){
        console.log(itemNeeded);
    }
    else{
        console.log("ID NEEDED NOT FOUND");
    }
}

const listData = ()=>{
    const allData = loadInfo()
    allData.forEach((obj)=>{
        console.log(obj.fname , obj.lname , obj.city);
    })
}

const listAllData = () => {
    const allData = loadInfo()
    allData.forEach((obj) => {
        console.log(obj);
    })
}

module.exports ={
    addPerson,
    deleteData,
    readData,
    listData,
    deleteAll,
    listAllData
}