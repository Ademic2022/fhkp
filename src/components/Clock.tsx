import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "America/New_York",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export default function Clock() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span>
      <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-status align-middle" />
      <span className="text-muted">NYC</span>
      <span className="ml-1.5 tabular-nums text-fg">{time}</span>
    </span>
  );
}
