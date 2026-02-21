let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let moveCount = 0;

let turn0 = true; //player X, player O

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7 ,8],
];

const resetGame = () => {
    turn0 = true;
    moveCount = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if (turn0){
            //player0
            box.innerText = "O";
            box.style.color = "#b0413e";
            turn0 = false;
        } else {
            //player1
            box.innerText = "X";
            box.style.color = "black";
            turn0 = true;
        }
        box.disabled = true;
        moveCount++;
        checkWinner();
    });
});


const disableBoxes = () =>{
    for(box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = () =>{
    for(box of boxes){
        box.disabled = false;
        box.innerText = "";
        box.style.color = "black";
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulation, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const showTie = () => {
    msg.innerText = "Game Draw!";
    msgContainer.classList.remove("hide");
};


const checkWinner = () => {
    for (pattern of winPatterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                //console.log("Winner", pos1val);
                showWinner(pos1val);
                return; //stop further checking
            }

        }
    }
    if(moveCount === 9){
        showTie();
    }
};

newGameBtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);