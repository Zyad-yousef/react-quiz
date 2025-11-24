export function StartScreen({ numQuestions, makeItActive }) {
  return (
    <div className="start">
      <h2>Welcome to the Quiz!</h2>
      <h3>{numQuestions} questions to test your react mastery</h3>
      <button className="btn btn-ui" onClick={makeItActive}>
        Let's Start
      </button>
    </div>
  );
}
