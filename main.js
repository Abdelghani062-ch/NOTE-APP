
let search_input=document.querySelector(".search_input")
let showFormBtn=document.querySelector("#showFormBtn")
let form_ajout=document.querySelector(".form")
let div_overlay=document.querySelector(".overlay")
let text_ajout=document.querySelector(".form textarea")
let addNoteBtn=document.querySelector("#addNoteBtn")
let btn_green=document.querySelector(".btn.btn-green")
let btn_yellow=document.querySelector(".btn.btn-yellow")
let btn_gray=document.querySelector(".btn.btn-gray")
let div_child=document.querySelectorAll(".notes-container div")
let trash=document.querySelector("#trash")
let data=[]
btn_green.addEventListener("click",()=>{
    let filter_green=data.filter(el=>el.status.includes("done"))
    afficher_note(filter_green)
})
btn_yellow.addEventListener("click",()=>{
    let filter_yellow=data.filter(el=>el.status.includes("pending"))
    afficher_note(filter_yellow)
})
btn_gray.addEventListener("click",()=>{
    afficher_note(data)
})
search_input.addEventListener("input",()=>{
    let text_recherche=search_input.value.toLowerCase()
    let text_filtred=data.filter(el=>el.note.toLowerCase().includes(text_recherche))
    afficher_note(text_filtred)
    
})

function genererId(){
    let char="abcdefghijklmnopqrstuvwxyz1234567890"
    let id=""
    for(let i=0;i<=10;i++){
        id+=char[Math.floor(Math.random()*char.length)]
    }
    return id
}
function showFormAjout(form,overlay){
        form.style.bottom="0%"
        overlay.classList.add("showOverlay")
}
function hiddFromAjout(form,overlay){
        form.style.bottom="-100%"
        overlay.classList.remove("showOverlay")
}
showFormBtn.addEventListener("click",()=>{
    showFormAjout(form_ajout,div_overlay)
})
div_overlay.addEventListener("click",()=>{
    hiddFromAjout(form_ajout,div_overlay)
})
function ajouter_note(text,arr){
    if(text.value.trim()!=""){
        let obj={
        id:genererId(),
        note:text.value,
        status:"pending",
        date_ajout:new Date().toLocaleString()
    }
    text.value=""
    if(arr){
        arr.push(obj)
    }
    
    hiddFromAjout(form_ajout,div_overlay)
    }
    else return
    

}
addNoteBtn.addEventListener("click",()=>{
    ajouter_note(text_ajout,data)
    afficher_note(data)
    localStorage.setItem("notes",JSON.stringify(data))



})
function afficher_note(arr){
    let div_container=document.querySelector(".notes-container")
    let nombre_done=document.querySelector("#counter-done")
    let nombre_pending=document.querySelector("#counter-pending")
    let nombre_all=document.querySelector("#counter-allNote")
    div_container.innerHTML=""
    data=data||[]
    nombre_all.innerHTML=data.length
    nombre_done.innerHTML=data.filter(el=>{
        return el.status=="done"
    }).length
    nombre_pending.innerHTML=data.filter(el=>{
        return el.status=="pending"
    }).length
    arr.forEach(el => {
        let div_notes=document.createElement("div")
        
        div_notes.id=el.id
        div_notes.className=`note ${el.status=="pending"?"note-pending":"note-done"}`
        div_notes.draggable=true
        let p=document.createElement("p")
        let btn=document.createElement("button")
        let span=document.createElement("span")
        p.innerHTML=el.note
        span.innerHTML=el.date_ajout
        div_notes.appendChild(p)
        div_notes.appendChild(btn)
        div_notes.appendChild(span)
        div_container.appendChild(div_notes)
       btn.addEventListener("click", () => {
        el.status = "done"
        localStorage.setItem("notes", JSON.stringify(data))
        afficher_note(data)
})
div_notes.addEventListener("dragstart", e => {
    e.dataTransfer.setData("text/plain", el.id)
})
});
}
function note_done(btn) {
    let id_done = btn.parentElement.id
    let obj_done = data.find(el => el.id == id_done)
    if (obj_done) {
        obj_done.status = "done"
    }
    localStorage.setItem("notes",JSON.stringify(data))
    afficher_note(data)
}
function restoreNote(){
    let data_note=JSON.parse(localStorage.getItem("notes"))||[]
    data=data_note
    afficher_note(data)
}

function trash_enter(){

    trash.addEventListener("dragover",(e)=>{
        e.preventDefault()
    
        trash.classList.add("trash")
    })
}
function trash_leave(trash_div){
    trash_div.addEventListener("dragleave", () => {
      trash_div.classList.remove("trash")
    });
}
function remove_note(trash_div){
    trash_div.addEventListener("drop", e => {
  e.preventDefault();
  let id_drop = e.dataTransfer.getData("text/plain");

  let arr_droped=data.filter(el=>{
    return el.id!=id_drop
  })
  data=arr_droped
  localStorage.setItem("notes", JSON.stringify(data));

  afficher_note(data)

  trash.style.background = "";  
});
}
trash_enter();
trash_leave(trash)
remove_note(trash)

restoreNote()








