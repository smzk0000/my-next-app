import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>はじめてのデプロイ！</h1>
      <Link href="/about">aboutページへ</Link>
    </div>
  );
}