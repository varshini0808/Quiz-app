function Result({questionbank, userAnswers, restartQuiz}){

  function getScore(){
    let finalScore =0;
    userAnswers.forEach((answer, index) => {
      if(answer === questionbank[index].answer){
        finalScore = finalScore + 1;
      }
    });
    return finalScore;
  }
  const score  = getScore();



  return <div>
    <h2>Quiz Completed</h2>
    <p>Your Score: {score}/{questionbank.length}</p>
    <button className ="restart-button" onClick={restartQuiz}>Restart</button>
  </div>;
}

export default Result;