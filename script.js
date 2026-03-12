function openModal(id){
document.getElementById(id).style.display="flex";
}

function closeModal(id){
document.getElementById(id).style.display="none";
}

window.addEventListener("load", function(){
setTimeout(function(){
document.getElementById("intro").style.display = "none";
}, 4500);
});

function showSection(sectionId){

let sections = document.querySelectorAll("section");

sections.forEach(section => {
section.style.display = "none";
});

document.getElementById(sectionId).style.display = "block";

}
