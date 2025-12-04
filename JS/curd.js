import {url} from '../JS/metadata.js';
const nameInput = document.getElementById("name");
const addBtn = document.getElementById("addbtn");
const list = document.getElementById("list");

//CREATE

addBtn.onclick = function(){
    const n = nameInput.Value;
    fetch(`${url}.json`,
        {method:"POST",
        body : JSON.stringify({n})
    })
    .then(()=>{
         nameInput.Value = "";
        loadData();
    });
};

//READ
function loadData(){
    fetch(`${url}.json`)
    .then(res => res.json())
    .then(data=>{
        list.innerHTML="";
        for(let key in data){
            list.innerHTML += `<li>${data[key].n}</li>`
        }
    });
}
loadData();