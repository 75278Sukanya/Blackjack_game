let cards=[]
let sum=0
let isAlive=false
let hasBlackJack=false
let message=""
let messageEl=document.getElementById("message-el")

let sumEl = document.getElementById("sum-el")

let cardsEl=document.getElementById("cards-el")

let playerEl=document.getElementById("player-el")

let player={
    name:"sukanya",
    chips: 145
}
playerEl.textContent=player.name+": $"+player.chips

// Write the conditional according to these rules:

// if less than or equal to 20 -> "Do you want to draw a new card? "
// else if exactly 21 -> "Wohoo! You've got Blackjack! "
// else -> "You're out of the game! "
function getRandomCard(){
    let num= Math.floor( Math.random()*13 ) + 1
    if(num===1){
        return 11
    }
     else if(num>10){
        return 10
    }
    else{
        return num
    }
}
function startGame(){
isAlive=true
let firstCard = getRandomCard()
let secondCard = getRandomCard()
cards=[firstCard,secondCard]
 sum = firstCard + secondCard 
renderGame()
}

function renderGame(){
sumEl.textContent=sum
cardsEl.textContent="Cards:"
for (let i = 0; i < cards.length; i++) {
        cardsEl.textContent += cards[i] + " "
    }
if (sum <= 20) {
    message="Do you want to draw a new card?"
} else if (sum === 21) {
    message="Wohoo! You've got Blackjack!"
    hasBlackJack=true
} else {
    message="You're out of the game! "
    isAlive=false
}

messageEl.textContent=message


}
function newCard(){
    console.log("Drawing a new card from the deck!")
    if(isAlive===true && hasBlackJack===false){
    let card=getRandomCard()
    sum+=card
    cards.push(card)
    renderGame()}
}
