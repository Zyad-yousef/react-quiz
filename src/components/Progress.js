export function Progress({ index, numQuestions, points, totalPoints, answer }) {
  return (
    <div className="progress">
      <progress value={index} max={numQuestions}></progress>
      <p>
        quetion <strong>{index + Number(answer !== null)}</strong>/
        {numQuestions}
      </p>
      <p>
        <strong>{points}</strong>/{totalPoints}
      </p>
    </div>
  );
}
