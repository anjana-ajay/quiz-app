"use client";
import { Option, Question } from "@/models/question";
import { generateQuestions } from "@/services/quizService";
import { useEffect, useRef, useState } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { MdTimer } from "react-icons/md";
import { useRouter } from "next/navigation";
import ScorePage from "../score-page/page";
import LoadingPage from "../loading-page";
export default function QuizPage({}) {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [answers, setAnswers] = useState<
    { questionId: number; isCorrect: boolean }[]
  >([]);
  const [showScorePage, setShowScorePage] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(60);
  const [hasFetched, setHasFetched] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const topic =
    typeof window !== "undefined" ? localStorage.getItem("topic") : null;

  // fetch questionnaire
  useEffect(() => {
    const fetchData = async () => {
      if (!topic) return;

      const data = await generateQuestions(topic.toLowerCase());
      setQuestions(data);
    };

    const timerId = setTimeout(() => {
      fetchData();
    }, 500);

    return () => clearTimeout(timerId);
  }, [topic]);

  // set current question and selected option if any
  useEffect(() => {
    if (questions.length > 0) {
      const currentQuestion = questions[currentQuestionIndex];
      setSelectedOption(currentQuestion?.selectedOption ?? null);
    }
  }, [currentQuestionIndex, questions]);

  // timer
  useEffect(() => {
    if (timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prevTime) => prevTime - 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      router.push("/timeout");
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [timeRemaining, router]);

  useEffect(() => {
    if (showScorePage) {
      if (timerRef.current) {
        clearInterval(timerRef.current); // Clear timer
      }
    }
  }, [showScorePage]);

  const currentQuestion = questions[currentQuestionIndex];

  // const goToPreviousQuestion = () => {
  //   setCurrentQuestionIndex(currentQuestionIndex - 1);
  // };

  // Next/Submit button action
  const handleNextQuestion = () => {
    if (!selectedOption) {
      alert("Please select an option for the current question.");
      return;
    }
    const isLastQuestion = currentQuestionIndex + 1 === questions.length;
    if (isLastQuestion) {
      setShowScorePage(true);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  // Skip button actions
  const handleSkipQuestion = () => {
    setSelectedOption(null);
    udpateAnswers({ questionId: currentQuestionIndex, isCorrect: false });
    const isLastQuestion = currentQuestionIndex + 1 === questions.length;

    isLastQuestion
      ? setShowScorePage(true)
      : setCurrentQuestionIndex((prev) => prev + 1);
  };

  // Option click action
  const handleOptionClick = (option: Option) => {
    setSelectedOption(option);

    setQuestions((prevQuestions) =>
      prevQuestions.map((question, index) => {
        if (index === currentQuestionIndex) {
          return {
            ...question,
            selectedOption: option,
          };
        }
        return question;
      })
    );
    const isCorrect = option.id === currentQuestion.correctOption;
    udpateAnswers({ questionId: currentQuestionIndex, isCorrect });
  };

  function udpateAnswers(data: any) {
    setAnswers((prevAnswers) => {
      const updatedAnswers = prevAnswers.filter(
        (answer) => answer.questionId !== currentQuestionIndex
      );
      return [...updatedAnswers, data];
    });
  }
  // Show loading message while questions are fetched
  if (!currentQuestion) {
    return <LoadingPage />;
  }

  // Navigate to score page when all questions are answers
  if (showScorePage) {
    const correctAnswers = answers.filter((answer) => answer.isCorrect).length;
    const incorrectAnswers = questions.length - correctAnswers;
    const percentageScore =
      answers.length > 0 ? (correctAnswers / questions.length) * 100 : 0;
    return (
      <ScorePage
        percentageScore={percentageScore}
        correctAnswers={correctAnswers}
        incorrectAnswers={incorrectAnswers}
        questions={questions}
        topic={topic}
        navigateBack={() => setShowScorePage(false)}
      />
    );
  }
  return (
    <div className="container mx-auto mt-5">
      <div className="flex justify-center">
        <div className="w-full md:w-4/5 lg:w-3/4">
          <div className="border">
            <div className="bg-white p-4 border-b flex justify-between items-center">
              <h4 className="font-bold">{topic} Quiz</h4>
              <span className="flex justify-evenly">
                <MdTimer className="text-xl"></MdTimer>:{timeRemaining}s
              </span>
              <span>
                ({currentQuestionIndex + 1} of {questions.length})
              </span>
            </div>
            <div className="bg-white p-4 border-b">
              <div className="flex items-center">
                <h3 className="text-red-600 font-bold">Q.</h3>
                <h5 className="ml-2">{currentQuestion.question}</h5>
              </div>
              {Object.values(currentQuestion.options).map((option) => (
                <div className="ml-4" key={option.id}>
                  <label className="flex items-center space-x-2 space-y-1">
                    <input
                      type="radio"
                      name={option.value}
                      value="option.id"
                      className="hidden peer"
                      checked={currentQuestion.selectedOption?.id === option.id}
                      onChange={() => handleOptionClick(option)}
                    />
                    <span className="inline-block py-2 px-4 border border-red-600 text-red-600 rounded hover:bg-red-600 hover:text-white transition peer-checked:bg-red-600 peer-checked:text-white">
                      {option.value}
                    </span>
                  </label>
                </div>
              ))}
            </div>
            <div className="flex justify-end space-x-1 items-center p-4 bg-white">
              {/* {currentQuestionIndex !== 0 && (
                <button
                  className="py-2 px-4  inline-flex items-center"
                  onClick={goToPreviousQuestion}
                >
                  <MdOutlineKeyboardArrowLeft className="mr-1" /> Previous
                </button>
              )} */}
              <button
                className="button-gray py-2 px-4 inline-flex items-center"
                onClick={handleSkipQuestion}
              >
                Skip
              </button>
              <button
                className="button-green py-2 px-4 inline-flex items-center"
                onClick={handleNextQuestion}
              >
                {currentQuestionIndex + 1 !== questions.length
                  ? "Next"
                  : "Submit"}
                <MdOutlineKeyboardArrowRight className="ml-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
