let container = document.querySelector(".container");
let weaponBox = container.querySelector(".weapon-box");
let playerChoiceBox = container.querySelector(".player-choices");
let weapons = weaponBox.querySelectorAll(".weapons div");
let player = playerChoiceBox.querySelector(".player-choice img");
let computer = playerChoiceBox.querySelector(".computer-choice img");
let resultBox = container.querySelector(".result-box")
let resultTxt = resultBox.querySelector("h3");
let playAgainBtn = resultBox.querySelector("button");
let wonValueTxt = document.querySelector(".score-box .won h3 span");
let lostValueTxt = document.querySelector(".score-box .lost h3 span");
let drawValueTxt = document.querySelector(".score-box .draw h3 span")


//Initialize the Scores
let won = 0, lost = 0, draw = 0;

//Define the computer possible choices
let computerChoices = ["Rock", "Paper", "Scissors"];

// Define the possible outcomes of the game
let outcomes = {
    RockRock: "Draw",
    RockPaper: "Computer",
    RockScissors: "You",
    PaperPaer: "Draw",
    PaperRock: "You",
    PaperScissors: "Computer",
    ScissorsScissors: "Draw",
    ScissorsRock: "Computer",
    ScissorsPaper: "You"
}

//Add event listener to the weapon choice
for (let i = 0; i < weapons.length; i++) {
    weapons[i].addEventListener("click", (e) => {

        //Set the revealing hands to rock
        player.src = "Rock.png";
        computer.src = "Rock.png"

        //Hide the weapon box and show the player choices
        weaponBox.style.display = "none";
        playerChoiceBox.style.display = "block";

        //Add a delay before showing the player choices
        setTimeout(() => {
            playerChoiceBox.classList.add("active")
        }, 1000);

        setTimeout(() => {
            //Pause the animation of revealing hands after 3 second
            let playerChoices = playerChoiceBox.querySelectorAll("div");
            for (let i = 0; i < playerChoices.length; i++) {
                playerChoices[i].style.animationPlayState = "Paused"
            }

            //Set the player choice to the selected weapon
            player.src = e.target.src;

            let randomChoice = computerChoices[Math.floor(Math.random() * computerChoices.length)];
            // console.log(randomChoice);
            computer.src = `${randomChoice}.png`;

            //Get the user choice and random choice to determine the outcome
            let userChoice = e.target.parentElement.className;
            let outcomeValue = outcomes[userChoice + randomChoice];
            
            // Show the Result
            showResult(outcomeValue);
        }, 4000);

    })
}

//Function to shsow the result of the game
let showResult = (result) => {
    // console.log(result);
    
    // Show the result box and set the container height
    resultBox.style.display = "block";

    // Update the result text and score
    if(result === "You"){
        resultTxt.innerHTML = "Congrats, You Won!'🎉";
        won++
        wonValueTxt.innerHTML = won;
    }else if (result === "Computer"){
        resultTxt.innerHTML = "You Lost😔";
        lost++;
        lostValueTxt.innerHTML = lost;
    }else{
        resultTxt.innerHTML = "Match Draw😊"
        draw++
        drawValueTxt.innerHTML = draw;
    }


}

// Add event listener to the play again button
playAgainBtn.addEventListener("click", ()=>{
    // Reset the game state
     playerChoiceBox.classList.remove("active")
     resultBox.style.display = "none";

     weaponBox.style.display = "block";
     playerChoiceBox.style.display = "none";

    //Resume the animation on the revealing hands when player choice his weapon
      let playerChoices = playerChoiceBox.querySelectorAll("div");
            for (let i = 0; i < playerChoices.length; i++) {
                playerChoices[i].style.animationPlayState = "running"
            }

})