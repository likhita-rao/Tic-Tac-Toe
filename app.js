let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newGamebtn=document.querySelector("#newgame");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turnO=true;
let winningarray=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,4,6],[2,5,8],[3,4,5],[5,6,7],[6,7,8]];

boxes.forEach((box)=>
{
    box.addEventListener("click",()=>
    {
        if(turnO)
        {
          box.innerText="O";
          turnO=false;
        }
        else
        {
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    });
});

const showWinner=(winner)=>{
    msg.innerText=`Congratulations!!.Winner is player ${winner}`;
    msgcontainer.classList.remove("hide");
}
const checkwinner=() =>{
     for(let pattern of winningarray)
     {
        let position1Value=boxes[pattern[0]].innerText;
         let position2Value=boxes[pattern[1]].innerText;
          let position3Value=boxes[pattern[2]].innerText;
          if(position1Value!="" && position2Value!="" && position3Value!="")
          {
            if(position1Value===position2Value && position2Value===position3Value)
            {
                console.log("Player "+ position1Value +"  is the Winner");
                showWinner(position1Value);
                boxes.forEach((box)=>
                {
                    box.disabled=true;
                });
            }
          }

     }
};

resetbtn.addEventListener("click",()=>{
    boxes.forEach((box) => {
    box.innerText="";
    box.disabled=false;
    });
    
    turnO=true;
    msg.innerText="";

});
newGamebtn.addEventListener("click",()=>{
    boxes.forEach((box) => {
    box.innerText="";
    box.disabled=false;
    });
    
    turnO=true;
    msg.innerText="";

}
);