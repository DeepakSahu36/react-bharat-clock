import { useEffect } from "react";
import { useState } from "react";

function CurrentTime() {
  const [date, setDate] = useState(new Date());
  useEffect(() => {
    console.log("Interval has beeen set")
    const intervalId = setInterval(() => {
      setDate(new Date());
    }, 1000);
    return () => {
      clearInterval(intervalId);
      console.log("interval cancelled")
    };
  }, []);
  return (
    <p className="fw-medium">
      This is the time :{date.toLocaleTimeString()} and Date :
      {date.toLocaleDateString()}
    </p>
  );
}

export default CurrentTime;
