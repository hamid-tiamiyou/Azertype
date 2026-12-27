const listemots=['cachalot','petunia','serviette','cachot','grec'];
const listephrases=["je suis là","c'est pas là",'oui ça va',"Nous sommes prêts","Régalez vous !"];
let score=0;
let i=0;
 let listeProposition=listemots;
 function afficherEmail(nom,email,score){
    let mailto=`mailto:${email}?subject=Partage du score Azertype&body=Salut, je suis ${nom} et je viens de réaliser le score ${score} sur le site d'Azertype!`;
    location.href=mailto;
 }
function afficherResultat(score,nombretotalproposes){
    let spanScore=document.querySelector(".zonescore span")
    let affichageScore=`${score}/${nombretotalproposes}`;
    spanScore.innerText=affichageScore;
    console.log("vous avez "+score+"sur"+nombretotalproposes);
}
function afficherProposition(proposition){
    let zoneProposition=document.querySelector(".zoneProposition");
    zoneProposition.innerText=proposition;
    
}
function validerNom(nom){
    if(nom.length<2){
        throw new Error("Le nom est trop court.");
        
    } 
}
function validerEmail(email){
    let champEmail=new RegExp("^[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\\.[a-zA-Z0-9._-]+$");
    if(!champEmail.test(email)){
        throw new Error("l'email n'est pas valide.");
    }
}
function lancerJeu(){
// on declenche les fonctions dans l'ordre
let nombretotalproposes=0;
let inputEcriture=document.getElementById("inputEcriture");
let valider=document.querySelector("button");

   afficherProposition(listeProposition[i]);
valider.addEventListener("click",()=>{
    console.log(inputEcriture.value);
    if(inputEcriture.value===listeProposition[i]){
        score++;
    }
    i++;
    afficherResultat(score,i);
    inputEcriture.value='';
    if(listeProposition[i]===undefined){
           afficherProposition("Le jeu est terminé!");
           valider.disabled=true;
    }else{
           afficherProposition(listeProposition[i]);
    }
})

afficherResultat(score,i);
}
function afficherMessageErreur(message){
            let spanErreurMessage=document.getElementById("erreurMessage");
    if(!spanErreurMessage){
            let popup=document.querySelector(".popup");
     spanErreurMessage=document.createElement("span");
    spanErreurMessage.id="erreurMessage";
    popup.append(spanErreurMessage);
    }
        spanErreurMessage.innerText=message;

}
 function gererFormulaire(scoreEmail){
    try{
        let nom=document.getElementById("nom").value;
        validerNom(nom);
        let email=document.getElementById("email").value;
        validerEmail(email);
        afficherMessageErreur("");
        afficherEmail(nom,email,scoreEmail);
    }catch(erreur){
        // gerer l'erreur
        afficherMessageErreur(erreur.message);
    }
        
    }
let balisechoix=document.querySelectorAll("input[type=radio]");
for(let z=0;z<balisechoix.length;z++){
    balisechoix[z].addEventListener("change",(event)=>{
        console.log(event.target.value);
        // APRES LE CHOIX
        if(event.target.value==="mots"){
            listeProposition=listemots;
        }else{
            listeProposition=listephrases;
        }
           afficherProposition(listeProposition[i]);
    })
    let submit=document.querySelector("form.formPartage");
    submit.addEventListener("submit",(event)=>{
        event.preventDefault();
        let scoreEmail=`${score}/${i}`;
        gererFormulaire(scoreEmail);
        
    })
   
    
}
lancerJeu();

