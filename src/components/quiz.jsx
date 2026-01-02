import { useState } from "react";
import Result from "./result";

function Quiz(){
  const questionbank = [
     {
    question: "What is the capital of France?",
    options: ["Paris", "Rome", "Berlin", "Madrid"],
    answer: "Paris",
  },
  {
    question: "What is the largest planet in our solar system?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: "Jupiter",
  },
  {
    question: "Who is known as the Father of the Nation in India?",
    options: ["Jawaharlal Nehru", "Subhas Chandra Bose", "Mahatma Gandhi", "Bhagat Singh"],
    answer: "Mahatma Gandhi",
  },
  {
    question: "Which ocean is the largest?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean",
  },
  {
    question: "What is the national animal of India?",
    options: ["Lion", "Elephant", "Tiger", "Leopard"],
    answer: "Tiger",
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    options: ["China", "Japan", "Thailand", "South Korea"],
    answer: "Japan",
  },
  {
    question: "How many continents are there in the world?",
    options: ["5", "6", "7", "8"],
    answer: "7",
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: "Carbon Dioxide",
  },
  {
    question: "Who wrote the national anthem of India?",
    options: ["Rabindranath Tagore", "Bankim Chandra Chatterjee", "Sarojini Naidu", "Subramania Bharati"],
    answer: "Rabindranath Tagore",
  },
  {
    question: "Which is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    answer: "2",
  },
  {
    question: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Perth"],
    answer: "Canberra",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Mercury"],
    answer: "Mars",
  },
  {
    question: "Which is the longest river in the world?",
    options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
    answer: "Nile",
  },
  {
    question: "What is the boiling point of water at sea level?",
    options: ["90°C", "95°C", "100°C", "110°C"],
    answer: "100°C",
  },
  {
    question: "Which sport is associated with Wimbledon?",
    options: ["Cricket", "Football", "Tennis", "Hockey"],
    answer: "Tennis",
  }
  ];

  const initialanswers = [null, null, null];

  

  const [userAnswers, setUserAnswers] = useState(initialanswers);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  const selectedAnswer = userAnswers[currentQuestion];

  function handleSelectOption(option){
    const newUserAnwers = [...userAnswers];
    newUserAnwers[currentQuestion] = option;
    setUserAnswers(newUserAnwers);
  }

  function goToNext(){
    if(currentQuestion === questionbank.length -1){
      setIsQuizFinished(true);
    }else{
      setCurrentQuestion(currentQuestion + 1);
    }
    
  }

  function goToPrevious(){
    if(currentQuestion >0){setCurrentQuestion(currentQuestion - 1);}
    
  }

  function restartQuiz(){
    setUserAnswers(initialanswers);
    setCurrentQuestion(0);
    setIsQuizFinished(false);
    
  }

  if(isQuizFinished){
    return <Result userAnswers={userAnswers} questionbank={questionbank} restartQuiz={restartQuiz}/>;
  }

  return (
    <div>
      
      <h2>Question {currentQuestion + 1}</h2>
      <p className="question">{questionbank[currentQuestion].question}</p>
      
      {questionbank[currentQuestion].options.map((option) => (
        <button key ={option} className={"option" + (selectedAnswer === option ? " selected" : "")} onClick={()=>handleSelectOption(option)}>
          {option}
         </button>

      ))}

      

      <div className="nav-buttons">
        <button onClick={goToPrevious} disabled={currentQuestion === 0}>Previous</button>
        <button onClick={goToNext} disabled={selectedAnswer === null}>
          {currentQuestion === questionbank.length -1 ? "Finish" : "Next"}

        </button>
      </div>
      
      
        
     </div>
  ); 
}
export default Quiz;