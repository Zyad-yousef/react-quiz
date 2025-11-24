// export function NextButton({ dispatch, answer, index, numQuestions }) {
//   if (answer === null) return null;
//   if (index === numQuestions - 1)
//     return (
//       <button
//         className="btn btn-ui"
//         onClick={() => dispatch({ type: "finishExam" })}
//       >
//         Finish
//       </button>
//     );
//   return (
//     <button
//       className="btn btn-ui"
//       onClick={() => dispatch({ type: "nextQuestion" })}
//     >
//       Next Question
//     </button>
//   );
// }
// export function NextButton({ dispatch, answer, index, numQuestions }) {
//   const isLastQuestion = index === numQuestions - 1;

//   return (
//     <button
//       className="btn btn-ui"
//       onClick={() =>
//         dispatch({ type: isLastQuestion ? "finishExam" : "nextQuestion" })
//       }
//       disabled={answer === null} // disable until answer is selected
//     >
//       {isLastQuestion ? "Finish" : "Next Question"}
//     </button>
//   );
// }
export function NextButton({ dispatch, answer, index, numQuestions }) {
  if (answer === null) return null; // nothing shown until answer is selected
  const isLastQuestion = index === numQuestions - 1;

  return (
    <button
      className="btn btn-ui"
      onClick={() =>
        dispatch({ type: isLastQuestion ? "finishExam" : "nextQuestion" })
      }
    >
      {isLastQuestion ? "Finish" : "Next Question"}
    </button>
  );
}
