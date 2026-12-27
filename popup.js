// c'est la fontion pour afficher le popup qui va basculer displane none vers la visibilit&é
function afficherPopup(){
    let popupBackground=document.querySelector(".popupBackground");
    popupBackground.classList.add("active");
}
// la fonction qui va cacher le popup qui va rebasculer visibilite en display none
function cacherPopup(){
    let popupBackground=document.querySelector(".popupBackground");
    popupBackground.classList.remove("active");
}

// ecouter les evenements
function initaddEventListenerPopup(){
     bouttonPartager=document.querySelector(".zonePartage button");
    let popupBackground=document.querySelector(".popupBackground");
    bouttonPartager.addEventListener("click",(event)=>{
        event.preventDefault();
        afficherPopup();
    })
    popupBackground.addEventListener("click",(event)=>{
        if(event.target===popupBackground){
            cacherPopup();
        }
    })

}
initaddEventListenerPopup();