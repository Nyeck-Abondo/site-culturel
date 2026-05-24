/**=====================================
 * VARIABLES DE LA SECTION NOURRITURE
 * MBOM KPWEM
 * =====================================
 */

const slideBtn01 = document.getElementById("btn01");
const slideContainer = document.getElementById("recipe1");
const recipeContent01 = document.getElementById("recipie01-content");

//VARIABLES DES PANEAUX DEROULANTS
const ingredient01 = document.getElementById("ingredient01")
const preparation01 = document.getElementById("preparation01")
const cuisson01 = document.getElementById("cuisson01")

slideBtn01.addEventListener("click", () => {
    if(slideContainer.classList.contains('active')) {
        ingredient01.classList.remove('reveal')
        preparation01.classList.remove('reveal')
        cuisson01.classList.remove('reveal')
        slideContainer.classList.remove('active') 
    } else {
        slideContainer.classList.add('active')
        ingredient01.classList.add("reveal")
        preparation01.classList.add("reveal")
        cuisson01.classList.add("reveal")
        slideContainer.classList.add("reveal")
    }
    
})

/**
 * ========================================
 * ANIMATION DE LA SECONDE RECETTE DE 
 * CUISINE
 * ========================================
 */

const slideBtn02 = document.getElementById("btn02")
const slideContainer02 = document.getElementById("recipe2")
const recipeContent02 = document.getElementById("recipie02-content")

//VARIABLES DES PANEAUX DEROULANTS
const ingredient02 = document.getElementById("ingredient02")
const preparation02 = document.getElementById("preparation02")
const cuisson02 = document.getElementById("cuisson02")

slideBtn02.addEventListener("click", () => {
    if(slideContainer02.classList.contains('active')) {
        setTimeout(() =>{
            ingredient02.classList.remove('reveal')
        }, 300)

        setTimeout(() =>{
            preparation02.classList.remove('reveal')
        }, 800)

        setTimeout(() =>{
            cuisson02.classList.remove('reveal')
        }, 1100)
        slideContainer02.classList.remove('active') 
    } else {
        setTimeout(()=> {

        }, 0.3)
        slideContainer02.classList.add('active')
        ingredient02.classList.add("reveal")
        preparation02.classList.add("reveal")
        cuisson02.classList.add("reveal")
    }
    
})

/**
 * ========================================
 * ANIMATION DE LA SECONDE RECETTE DE 
 * CUISINE
 * ========================================
 */

const slideBtn03 = document.getElementById("btn03")
const slideContainer03 = document.getElementById("recipe3")
const recipeContent03 = document.getElementById("recipie03-content")

//VARIABLES DES PANEAUX DEROULANTS
const ingredient03 = document.getElementById("ingredient03")
const preparation03 = document.getElementById("preparation03")
const cuisson03 = document.getElementById("cuisson03")

slideBtn03.addEventListener("click", () => {
    if(slideContainer03.classList.contains('active')) {
        ingredient03.classList.remove('reveal')
        preparation03.classList.remove('reveal')
        cuisson03.classList.remove('reveal')
        slideContainer03.classList.remove('active') 
    } else {
        slideContainer03.classList.add('active')
        ingredient03.classList.add("reveal")
        preparation03.classList.add("reveal")
        cuisson03.classList.add("reveal")
    }
    
})

/**
 * ========================================
 * ANIMATION DE LA SECONDE RECETTE DE 
 * CUISINE
 * ========================================
 */

const slideBtn04 = document.getElementById("btn04")
const slideContainer04 = document.getElementById("recipe3")
const recipeContent04 = document.getElementById("recipie04-content")

//VARIABLES DES PANEAUX DEROULANTS
const ingredient04 = document.getElementById("ingredient04")
const preparation04 = document.getElementById("preparation04")

slideBtn04.addEventListener("click", () => {
    if(slideContainer04.classList.contains('active')) {
        ingredient04.classList.remove('reveal')
        preparation04.classList.remove('reveal')
        slideContainer04.classList.remove('active') 
    } else {
        slideContainer04.classList.add('active')
        ingredient04.classList.add("reveal")
        preparation04.classList.add("reveal")
    }
})

/**
 * ========================================
 * ANIMATION DE LA SECONDE RECETTE DE 
 * CUISINE
 * ========================================
 */

const slideBtn05 = document.getElementById("btn05")
const slideContainer05 = document.getElementById("recipe3")
const recipeContent05 = document.getElementById("recipie05-content")

//VARIABLES DES PANEAUX DEROULANTS
const ingredient05 = document.getElementById("ingredient05")
const preparation05 = document.getElementById("preparation05")

slideBtn05.addEventListener("click", () => {
    if(slideContainer05.classList.contains('active')) {
        ingredient05.classList.remove('reveal')
        preparation05.classList.remove('reveal')
        slideContainer05.classList.remove('active') 
    } else {
        slideContainer05.classList.add('active')
        ingredient05.classList.add("reveal")
        preparation05.classList.add("reveal")
    }
})

/**
 * =======================================
 * GESTION DU THEME DE LA PAGE DE CUISINE
 * =======================================
 */

const themeBtn = document.getElementById("ln-btn")
const header3 = document.querySelectorAll('h3')
const header = document.querySelector("header")
const mainContent = document.querySelector('.main-content')
const slide = document.querySelector('.slide-container')
const textHeading = document.querySelectorAll('.slide-content h4')
const recipe2 = document.getElementById("recipe2")
const slideText = document.querySelectorAll('.slide-content p')

function changeTheme() {
    if (themeBtn.classList.contains("light")) {
        header.style.background = "#8A4621"
        mainContent.style.background = "#FBF9F4"
        slide.style.color = "#231B15"
        header3.forEach(heading =>{
            heading.style.color = "#8A4621"
        })

        slideText.forEach(paragraph => {
            paragraph.style.color = "#080b12"
        })

        recipe2.style.background = "#4e342e"
        recipe2.style.color = "#fff"
    } else {
        header.style.background = "#080b12"
        mainContent.style.background = "#121415"
        slide.style.color = "#fff"
        header3.forEach(heading =>{
            heading.style.color = "#fff"
        })

        slideText.forEach(paragraph => {
            paragraph.style.color = "#fff"
        })

        recipe2.style.background = "#f8f7f5"
        recipe2.style.color = "#fff"
    }
}

themeBtn.addEventListener("click", () =>{
    if (themeBtn.classList.contains("light")) {
        themeBtn.classList.remove("light")
        changeTheme()
    } else {
        themeBtn.classList.add("light")
        changeTheme()
    }
    
})