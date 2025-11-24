import { useEffect } from "react";
export function Timer({ dispatch, remainingTime }) {
  let minutes = Math.floor(remainingTime / 60);
  let seconds = remainingTime % 60;
  useEffect(() => {
    const intervalId = setInterval(() => {
      dispatch({ type: "tick" });
    }, 1000);

    // Cleanup function - runs when component unmounts
    return () => clearInterval(intervalId);
  }, [dispatch]);

  return (
    <div className="timer">
      {minutes < 10 ? `0${minutes}` : minutes}:
      {seconds < 10 ? `0${seconds}` : seconds}
    </div>
  );
}
