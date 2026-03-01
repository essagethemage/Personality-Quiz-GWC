
var VisualLearnerScore = 0;
var ReadingWritingLearnerScore = 0;
var questionCount = 0;

var q1a1 = document.getElementById("q1a1");
var q1a2 = document.getElementById("q1a2");

var q2a1 = document.getElementById("q2a1");
var q2a2 = document.getElementById("q2a2");

var q3a1 = document.getElementById("q3a1");
var q3a2 = document.getElementById("q3a2");

var result = document.getElementById("result");

var restartButton = document.getElementById("restart");

q1a1.addEventListener("click", VisualLearner);
q1a2.addEventListener("click", ReadingWritingLearner);
q2a1.addEventListener("click", VisualLearner);
q2a2.addEventListener("click", ReadingWritingLearner);
q3a1.addEventListener("click", VisualLearner);
q3a2.addEventListener("click", ReadingWritingLearner);

restartButton.addEventListener("click", restartQuiz);

function VisualLearner() {
  VisualLearnerScore += 1;
  questionCount += 1;
  
  console.log("questionCount = " + questionCount + " VisualLearnerScore = " + VisualLearnerScore);

if(questionCount == 3) {
  console.log("You finished the quiz! Ready for your results?!")
    updateResult();
}
}

function ReadingWritingLearner() {
  ReadingWritingLearnerScore += 1;
  questionCount += 1;
  console.log("questionCount = " + questionCount + "ReadingWritingLearnerScore = " + ReadingWritingLearnerScore);
  
  if(questionCount == 3) {
    console.log("You finished the quiz! Ready for your results?!")
    updateResult();
  }
}


function updateResult() {
  if(VisualLearnerScore >= 2) {
    console.log("You learn most effectively with images and diagrams; you are a visual learner!")
    result.innerHTML = "You learn most effectively with images and diagrams; you are a visual learner!";
  } else if (ReadingWritingLearnerScore >= 2){
    console.log("You learn most effectively when you are reading or writing the materials!")
    result.innerHTML = "You learn most effectively when you are reading or writing the materials!";
  }
  }

function restartQuiz() {
  result.innerHTML = "You are a ...";
  VisualLearnerScore = 0;
  ReadingWritingLearnerScore = 0;
  questionCount = 0;

  console.log("Quiz restarted");
  console.log("VisualLearnerScore = " + VisualLearnerScore);
  console.log("ReadingWritingLearnerScore = " + ReadingWritingLearnerScore);
  console.log("questionCount = " + questionCount)
}
