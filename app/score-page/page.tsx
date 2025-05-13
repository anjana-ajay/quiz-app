"use client";
import { Question } from "@/models/question";
import { getServerSideProps } from "next/dist/build/templates/pages";
import { useRouter } from "next/navigation";

type Props = Awaited<ReturnType<typeof getServerSideProps>>["props"];
export default function ScorePage({
  percentageScore,
  correctAnswers,
  incorrectAnswers,
  questions,
  topic,
}: Props) {
  const router = useRouter();

  function navigateBack() {
    router.push("/");
  }

  const download = () => {
    const htmlContent = questions
      .map(
        (q: Question, index: number) => `
    <h3>Q${index + 1}: ${q.question}</h3>
    <ul>
      ${q.options.map((option) => `<li>${option.value}</li>`).join("")}
    </ul>
    <p><strong>Correct Answer:</strong> ${
      q.options.find((option) => option.id === q.correctOption)?.value
    }</p>
  `
      )
      .join("");

    const blob = new Blob(
      [
        `
    <html>
    <head><meta charset="utf-8"><title>Questionnaire</title></head>
    <body>${htmlContent}</body>
    </html>
  `,
      ],
      { type: "application/msword" }
    );

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${topic}-questionnaire.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href); // Clean up
  };

  return (
    <div className="font-semibold">
      <div className="text-3xl mt-52">
        You have successfully completed the test!
      </div>
      <div className="text-6xl mt-3 text-green-700">
        Your Score:<span className="text-gray-900">{percentageScore}%</span>
      </div>

      {percentageScore > 0 && percentageScore < 100 && (
        <>
          <div className="text-xl mt-4">Correct Answers: {correctAnswers}</div>
          <div className="text-xl mt-2">
            Incorrect Answers: {incorrectAnswers}
          </div>
        </>
      )}
      <div className="space-x-2 mt-10">
        <button className="min-w-56" onClick={() => download()}>
          Download Questionnaire
        </button>
        <button className="w-56" onClick={() => navigateBack()}>
          DASHBOARD
        </button>
        <button className="w-56">LEADERBOARD</button>
      </div>
    </div>
  );
}
