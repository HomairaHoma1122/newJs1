const walid = document.getElementById("parent");
async function takeData(){
    const respons = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await respons.json();
    console.log(data);
    for(let info of data){
        const head = document.createElement("h1");
        const para =document.createElement("p");
        const span = document.createElement("span");
        //span.setAttribute("href", `tel: ${info.phone}`)
        head.textContent = info.username
        para.textContent = info.street
        span.textContent = info.city
        const box = document.createElement("div")
        box.append(head, para, span);

        box.style.cssText = "width:70%; margin: 9px auto; box-shadow: 2px 2px 12px rgba(0,0,0,0,7); padding: 12px; "
        walid.appendChild(box)
    }
}
takeData();