const inputPassword =document.querySelector("#password")

const inputLength = document.querySelector('#password-length')

let inputLengthvalue = 8

function generatePassword(){
const chars = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ123456789?!@&*()[]"
let password = ""
for(let i =  0; i <6; i++){

    const randomNumber = =Match.floor( Math.random()* chars.length)

    password += chars.substring(randomNumber,randomNumber+1)

}

function copy(){

    navigator.clipboard.writeText
}

inputPassword.value ="password"

inputLengthvalue = inputLength.value

}

inputLength.addEventListener('input',function(){
generatePassword()
console.log(inputLengthvalue)
} )

generatePassword()