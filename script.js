let gameSeq = [];
let userSeq = [];

let btns = ["red","green","yellow","blue"];
let started = "false";
let level = 0;

let h3 = document.querySelector("h3");

 document.addEventListener("keypress",function(){
    if(started == "false"){
        started = true;
         levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
       
    },250);
    
}

 function levelUp(){
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    console.log(randIdx);
    console.log(randColor);
    console.log(randBtn);

    gameSeq.push(randColor);
    gameFlash(randBtn);
 }

 function ckeckAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp , 1000);

        }
    }else{
        h3.innerHTML =`Game Over! Your score is <b> ${level} </b> <br> press any key to start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function (){
            document.querySelector("body").style.backgroundColor = "white";
        },150)
        reset();
    }
 }

 function btnPress(btn){
       btn = this;
      gameFlash(btn);
      let userColor = btn.getAttribute("id");
      
      userSeq.push(userColor);
      console.log(userSeq);
      
      ckeckAns(userSeq.length - 1);
 }

 let btnAll = document.querySelectorAll(".btn");
 
 for(btn of btnAll){
    btn.addEventListener("click", btnPress);
}
function reset(){
    started = "false";
    userSeq = [];
    gameSeq = [];
    level = 0;
}
 

