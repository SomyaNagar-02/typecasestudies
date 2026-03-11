let answers :any ={};
function recordAnswer(questionID : number , answer :any):void{
    answers[questionID] =answer;
}

recordAnswer(1,"yes");
recordAnswer(2,10);
recordAnswer(3, [1, 2, 3]);     

console.log(answers);