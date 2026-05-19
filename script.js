const quiz=[
    {question:"which language runs in web browser?",
    options:["Java","Python","JavaScript","SQL"],
    answer:"JavaScript"
    },
    {question:"What does CSS stands for?",
        options:["Central Style Sheet","Cascading Style Sheets","Computer Style Sheet","Creative Style System"],
        answer:"Cascading Style Sheets"
    },
   
    {question:"Which method is used to display output in console?",
    options:["print()","console.log()","display()","write()"],
    answer:"console.log()"
    },
   
]
let currentquestion=0;
let score=0;
let time=10;
let timer;


function showquestion(){
   let q=quiz[currentquestion];
    document.getElementById("question").innerHTML=q.question;
}
function showoption()
{
    let q=quiz[currentquestion];
    let options = document.querySelectorAll(".options");
    
    options.forEach(
        function(btn,index){
            
           btn.innerHTML=q.options[index];
             btn.onclick=function(){
                if(btn.innerHTML===q.answer){
                    score++;
                }
                nextquestion();
            }
        }
    );
}
function nextquestion(){
   
    currentquestion++;
    if(currentquestion<quiz.length){
      time=10;
      showquestion();
      showoption();
}
else{
   
        clearInterval(timer);
        localStorage.setItem("lastScore", score);
        let highScore = localStorage.getItem("highScore") || 0;
        if (score > highScore) {
            localStorage.setItem("highScore", score);
        }
    document.getElementById("question").innerHTML="QUIZ FINISHED! SCORE: "+score;
    document.querySelectorAll(".options").forEach(b => b.style.display = "none");
}
}
timer=setInterval(function(){
time--;
document.getElementById("timer").innerHTML=time;
if(time<=0){
    nextquestion();
}
},1000);

function refresh(){
    location.reload();
}
showquestion();
showoption();
