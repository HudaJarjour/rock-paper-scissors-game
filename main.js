const playerChoice=document.getElementById("player-choice");
const computerChoice=document.getElementById("computer-choice");
const resultDiv=document.getElementById("result");

const choices=["rock","paper","scissors"];

const images={
    rock:"images/rock.png",
    paper:"images/paper.png",
    scissors:"images/scissors.png",
};

function playGame(playerSelction){
    playerChoice.src=images[playerSelction];

    toggleButtons(false);

    const shuffleInterval=setInterval(() => {
        const random=choices[Math.floor(Math.random()*choices.length)];
        computerChoice.src=images[random];
    }, 50);

    setTimeout(()=>{
        clearInterval(shuffleInterval);
        const computerSelction=choices[Math.floor(Math.random()*choices.length)];
         computerChoice.src=images[computerSelction];

         let result=getResult(playerSelction,computerSelction);
         resultDiv.innerHTML=result;
         saveResult(playerSelction,computerSelction,result);
         displayHistoryMatches();
    },2000);

    setTimeout(() => {
        playerChoice.src="images/choose.png";
        computerChoice.src="images/random.png";
        resultDiv.innerHTML="";
        toggleButtons(true);
    }, 4000);
}

function getResult(player,computer){
    if(player===computer) return "Draw";

    if(
        (player==="rock" && computer==="scissors")||
        (player==="paper" && computer==="rock")||
        (player==="scissors" && computer==="paper")){
        return "Win"
    }else{
        return "Lose"
    }
}

function saveResult(player,computer,result){
    const matchHistory=JSON.parse(localStorage.getItem("match")) || [];
    matchHistory.push({player,computer,result});
    if(matchHistory.length>10)matchHistory.shift();
    localStorage.setItem("match",JSON.stringify(matchHistory));
}

function displayHistoryMatches(){
    let matchHistory=JSON.parse(localStorage.getItem("match")) || [];

    let historyContainer=document.getElementById("match-history");
    let resetContainer=document.getElementById("reset-container");

    let winCount=matchHistory.filter((match)=>match.result==="Win").length;
    let loseCount=matchHistory.filter((match)=>match.result==="Lose").length;
    let drawCount=matchHistory.filter((match)=>match.result==="Draw").length;

    if(matchHistory.length===0)return;

    let tableHTML=`
      <table> 
        <caption>Match History</caption>
        <tHead>
          <tr>
            <th>#</th>
            <th>Your Choice</th>
            <th>Computer's Choice</th>
            <th>Result</th>
          </tr>
        </tHead>
        <tBody>
    `;

    matchHistory.forEach((match,index)=>{
        tableHTML+=`
        <tr>
          <td>${index+1}</td>
          <td>${match.player}</td>
          <td>${match.computer}</td>
          <td>${match.result}</td>
        </tr>
        `;
    });

    tableHTML+=`
      </tbody>
      </table>
    `;
    historyContainer.innerHTML=tableHTML;
    historyContainer.innerHTML+=`
      <div class="stats">
        <div>Win <span>${winCount}</span></div>
        <div>Lose <span>${loseCount}</span></div>
        <div>Draw <span>${drawCount}</span></div>
      </div>
    `;

    resetContainer.innerHTML=`<button id="reset-btn" class="reset-btn">Reset Score</button>`;
    document.getElementById("reset-btn").addEventListener("click",function(){
        localStorage.removeItem("match");
        location.reload();
    });
}

function toggleButtons(state){
    const buttons=document.querySelectorAll(".buttons button");
    buttons.forEach((button)=>{
        button.disabled=!state;
        button.style.opacity=state?"1":".7";
    });
}

document.addEventListener("DOMContentLoaded",displayHistoryMatches);