
import Link from "next/link";

export default function About() {
  return (
    <div>
      <h1>aboutページ</h1>
      <p>このページは localhost:3000/about です</p>
      <Link href="/">トップページへ</Link>
    </div>
  );
}