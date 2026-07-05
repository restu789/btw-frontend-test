import { useEffect, useState } from "react";

export default function useCurrentTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const socket = new WebSocket(
      "wss://time.btwedutech.com"
    );

    socket.onmessage = (event) => {
      const unix = Number(event.data);

      if (Number.isNaN(unix)) {
        return;
      }

      const date = new Date(unix * 1000);

      setTime(
        date.toLocaleString("id-ID", {
          timeZone: "Asia/Jakarta",
          weekday: "long",
          day: "2-digit",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    return () => {
      socket.close();
    };
  }, []);

  return time;
}