function tossCoin(){
    let para = document.getElementById("result");
    let tossResult = Math.random() < 0.5? "Head" : "Tails";
    para.textContent = "Result:"+ tossResult;
}