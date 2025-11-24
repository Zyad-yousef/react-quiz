export function Options({ question, dispatch, answer }) {
  return (
    <div className="options">
      {question.options.map((option, index) => {
        const isAnswer = index === answer;
        const isCorrect = index === question.correctOption;

        return (
          <button
            key={index}
            className={`btn btn-option 
              ${isAnswer ? "answer" : ""} 
              ${answer !== null ? (isCorrect ? "correct" : "wrong") : ""}
            `}
            onClick={() => dispatch({ type: "newAnswer", payload: index })}
            disabled={answer !== null}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
