"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DashboardPage() {
  const topics = [
    { id: 1, value: "Java" },
    { id: 2, value: "Javascript" },
    { id: 3, value: "Html" },
    { id: 4, value: "Python" },
    { id: 5, value: "Css" },
  ];
  const [topic, setTopic] = useState("");
  const [showMore, setShowMore] = useState(false);
  const displayedTopics = showMore ? topics : topics.slice(0, 3);
  const router = useRouter();

  function handleTopicChange(value: string) {
    setTopic(value);
    localStorage.setItem("topic", value);
  }

  function navigateToQuizPage() {
    router.push("/quiz-page");
  }

  return (
    <div className="flex flex-col justify-center items-center text-red-600 mt-36">
      <div
        className="font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight mb-8 text-shadow"
        style={{ textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5)" }}
      >
        Welcome to Quiz App
      </div>
      <div className="space-x-2">
        <p className="text-gray-700 text-xl mb-5 text-center font-semibold">
          Choose a topic to begin your test
        </p>
        <div className="flex space-x-1 mb-10">
          {displayedTopics.map((item) => (
            <div
              key={item.id}
              className="rounded-full bg-gray-50 p-2 text-red-600 shadow-xl cursor-pointer  hover:-translate-y-1 "
              onClick={() => {
                handleTopicChange(item.value);
              }}
            >
              {item.value}
            </div>
          ))}
          {!showMore && (
            <div
              className="bg-gray-50 text-red-600  p-2 rounded-full cursor-pointer shadow-xl hover:-translate-y-1"
              onClick={() => setShowMore(true)}
            >
              ...
            </div>
          )}
        </div>

        <button
          disabled={!topic}
          className="w-56 p-2"
          onClick={() => navigateToQuizPage()}
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}
