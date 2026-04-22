// get the input
// get button
// get the result

// addEventlist....
const input = document.querySelector('.input')
const button = document.querySelector('.guess-btn')
const result = document.querySelector('.result')

const min = 1
const max = 10
const correctNumber = Math.floor(Math.random() * (max - min + 1)) + min

button.addEventListener('click', guessNumber)

function guessNumber(){
    const userGuess = Number(input.value)
    if(userGuess > correctNumber){
        result.textContent = 'Too high!'
        result.style.color = 'red'
    }else if(userGuess === correctNumber){
        result.textContent = 'Corrrect answer..'
    }
    else if(userGuess < correctNumber){
        result.textContent = `Too low! ${correctNumber}`
        result.style.color = 'brown'
    }else{
        result.textContent = 'Enter a number between 1 - 10'
    }

}