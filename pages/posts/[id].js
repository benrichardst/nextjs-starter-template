import { useRouter } from "next/router";
export default function Post() {
  const { query } = useRouter();
  return <main><h1>Post {query.id}</h1></main>;
}
