"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAccountContext } from "../AccountContext";
import * as client from "../client";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("STUDENT");
  const router = useRouter();
  const { setCurrentUser } = useAccountContext();
  const signup = async () => {
    const current = await client.signup({ username, password });
    setCurrentUser(current);
    router.push("/account/profile");
  };
  // const signup = () => {
  //   if (!username || !password) return;
  //   setCurrentUser({
  //     _id: crypto.randomUUID(),
  //     username,
  //     password,
  //     firstName: "",
  //     lastName: "",
  //     email: "",
  //     role,
  //     loginId: "",
  //     section: "",
  //     lastActivity: "",
  //     totalActivity: "",
  //   });
  

  return (
    <div id="wd-signup-screen" className="max-w-sm">
      <h3 className="mb-3 text-2xl font-semibold">Sign up</h3>
      <input
        id="wd-username"
        placeholder="username"
        className="wd-username block mb-2 w-[300px] rounded border border-neutral-300 px-3 py-2"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        id="wd-password"
        placeholder="password"
        className="wd-password block mb-2 w-[300px] rounded border border-neutral-300 px-3 py-2"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <select
        id="wd-role"
        className="block w-[300px] appearance-none rounded-md border border-gray-300 py-2 pl-2 mb-2 text-sm"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="FACULTY">Faculty</option>
        <option value="STUDENT">Student</option>
      </select>
      <button type="button" onClick={signup} id="wd-signup-btn" className="mb-2 block cursor-pointer w-[300px] rounded bg-green-600 px-3 py-2 text-center text-white no-underline">
        Sign up
      </button>{" "}
      <Link href="/account/signin" id="wd-signin-link" className="mb-2 block w-[300px] rounded bg-blue-600 px-3 py-2 text-center text-white no-underline">
        Sign in
      </Link>
    </div>
  );
}