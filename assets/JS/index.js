const SingInButton = document.getElementById("sign-in-btn")
const LoginForm =document.getElementById("first-container")
const CloseForm = document.getElementById("close-form")

SingInButton.addEventListener("click", function () {
    LoginForm.style.display = "block"
})

CloseForm.addEventListener("click", function () {
    LoginForm.style.display = "none"
})

/**=============================================
 * GESTION DES BOUTONS DE LA PAGE DE CUISINE
 * =============================================
*/

//DEFINITION DES CONSTANTES
const foodCardBtn05 = document.getElementById("card-button");
const foodCard05Content = document.getElementById("card-content05");
const foodCard05Global = document.getElementById('card-food05');

const subTitle = document.createElement('h4');
const subTitle01 = document.createElement('p');
const subTitle02 = document.createElement('p');
const unOrderedList = document.createElement('ul');
const listElement01 = document.createElement('li');
const listElement02 = document.createElement('li');
const listElement03 = document.createElement('li');

const OrderedList = document.createElement('ol');
const listElement04 = document.createElement('li');
const listElement05 = document.createElement('li');
const listElement06 = document.createElement('li');
const listElement07 = document.createElement('li');
const listElement08 = document.createElement('li');

//DEFINITION DES VARIABLE
let clickCount = 0


//MARQUAGE DU BOUTON COMME INACTIF
foodCardBtn05.classList.add('inacticve');

//REMPLISSAGE DES LISTES
listElement01.textContent = '4 aubergines africaines (petites aubergines sauvages du village, appelées « zoñ »).'
listElement02.textContent = '1 litre d’eau.'
listElement03.textContent = 'Optionnel : citronnelle, messep (basilic sauvage), petit piment (pour plus de goût).'

//liste ordonnee
listElement04.textContent = 'Lavez les aubergines (ne les épluchez pas).';
listElement05.textContent = 'Faites-les bouillir dans l’eau 10-20 min.'
listElement06.textContent = 'Éteignez le feu, laissez tiédir 10-15 min.'
listElement07.textContent = 'Écrasez les aubergines dans l’eau avec une cuillère en bois pour extraire la pulpe.'
listElement08.textContent = 'Laissez macérer 10 min, filtrez ou non selon préférence. Servez tiède (pas froid).'

console.log(foodCard05Content)

//AJOUT DES ELEMENT AU LISTES RESPECTIVES
unOrderedList.classList.add('igredient');
subTitle.textContent = 'Recette (pour 4 personnes)'
subTitle01.textContent = 'Ingredients:'
subTitle02.textContent = 'Etapes:'

//LISTE 01
unOrderedList.appendChild(subTitle);
unOrderedList.appendChild(subTitle01);
unOrderedList.appendChild(listElement01);
unOrderedList.appendChild(listElement02)
unOrderedList.appendChild(listElement03)

//LISTE 02
OrderedList.appendChild(subTitle02)
OrderedList.appendChild(listElement04)
OrderedList.appendChild(listElement05)
OrderedList.appendChild(listElement06)
OrderedList.appendChild(listElement07)
OrderedList.appendChild(listElement08)

//gestion des evenements
foodCardBtn05.addEventListener('click', () =>{
    clickCount++;

    if (clickCount % 2 === 0) {
        if (foodCard05Global.classList.contains('active')) {
            foodCard05Global.classList.remove('active')   
        }

        setTimeout(() =>{
                unOrderedList.style.opacity = '0'
                OrderedList.style.opacity = '0'
            }, 300)

            setTimeout(() =>{
                unOrderedList.remove()
                OrderedList.remove()
            }, 100)

        foodCard05Global.classList.add('inactive')
        foodCard05Global.style.height = '48vh'
    }
    else {
        if (foodCard05Global.classList.contains('inactive')) {
            foodCard05Global.classList.remove('inactive')   
        }
        foodCard05Global.classList.add('active')
        foodCard05Content.insertBefore(unOrderedList, foodCardBtn05)
        foodCard05Content.insertBefore(OrderedList, foodCardBtn05)
        
        setTimeout(() =>{
            unOrderedList.style.opacity = '1'
            OrderedList.style.opacity = '1'
        }, 1000)

        foodCard05Global.style.overflow = 'visible';
        foodCard05Global.style.height = '750px'
        foodCardBtn05.classList.remove('inactive')
        foodCardBtn05.classList.add('active')
    }
});


//FADE IN DES PAGES HTML
window.addEventListener('pageswap', (e) => {
  if (e.viewTransition && navigation.activation.navigationType === 'traverse') {
    document.documentElement.classList.add('back-navigation');
  }
});