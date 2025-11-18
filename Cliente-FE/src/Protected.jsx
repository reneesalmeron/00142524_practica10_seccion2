import { useEffect, useState } from "react";
import API from "./utils/api";

export default function Protected() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    API.get("/protected")
      .then((res) => setMessage(res.data.message))
      .catch((err) => console.log(err));
  }, []);

  return <h1>{message}</h1>;
}