const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

const PASSWORD_LENGTH = 15

const pwd1 = document.getElementById("pwd1")
const pwd2 = document.getElementById("pwd2")

const passwordButtons = document.querySelectorAll(".password-btn")
const generatedPasswordSection = document.getElementById("generated-password-section")

document.getElementById("generate-btn").addEventListener("click", function(){
    pwd1.textContent = generatePassword()
    pwd2.textContent = generatePassword()
    generatedPasswordSection.style.visibility = "visible"
})

function generatePassword(){
    let password = ""
    for (let i = 0; i < PASSWORD_LENGTH; i++){
        const randomChar = Math.floor(Math.random() * characters.length)
        password += characters[randomChar]
    }
    return password
}

passwordButtons.forEach(function (button) {
    button.addEventListener("click", function(){
        navigator.clipboard.writeText(this.textContent)

        const originalTooltipText = this.getAttribute("data-tooltip")
        this.setAttribute("data-tooltip", "Copied!")

        setTimeout(() => {
            this.setAttribute("data-tooltip", originalTooltipText)
        }, 500)
    })
})