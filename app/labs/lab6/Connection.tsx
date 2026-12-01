"use client"
import { useState } from "react";
import axios from "axios"; 
import { read } from "fs";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function Connection() {
  const [status, setStatus] = useState<unknown>("Click to read the connection status."); 
  const readStatus = async () => {
    const response = await axios.get(`${HTTP_SERVER}/lab6/connection`); 
    setStatus(response.data);
  };
  return (
    <div>
      <h3>MongoDB Connection</h3>
      <p>Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This demo checks the server's database connection status.</p>
      <button
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2"
        onClick={readStatus}
      >
        Read connection status
      </button>
      <pre>{JSON.stringify(status, null, 2)}</pre>
    </div>
  )
}
