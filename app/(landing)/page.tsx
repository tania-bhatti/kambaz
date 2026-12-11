import Link from "next/link";

export default function LandingPage() {
  return (
    <div>
      <h1>Kambaz Quizzes</h1>
      <p>Made by: Tania Bhatti (CS 4550 Sec 1)</p>
      <h2>Go To Kambaz Sign in/Sign up Page</h2>
      <Link href="/account/signin">
        Link
      </Link>
      <h3>Frontend GitHub Repo</h3>
      <a href="https://github.com/tania-bhatti/kambaz/tree/quizzes" target="_blank" rel="noopener noreferrer">Link</a>
      <h3>Server GitHub Repo</h3>
      <a href="https://github.com/tania-bhatti/webdev-server/tree/quizzes-server" target="_blank" rel="noopener noreferrer">Link</a>
    </div>
  )
}