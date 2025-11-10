export default async function Home() {
  let data;

  try {
    const res = await fetch('http://localhost:3000/api/blogs');
    if (!res.ok) {
      throw new Error(`Failed to fetch blogs: ${res.status} ${res.statusText}`);
    }
    data = await res.json();
  } catch (error) {
    console.log(error);
  }

  return (
    <div>
      <h2>Blog List (Server Component)</h2>
      <p>Total: {data.totalCount} | Pages: {data.totalPages}</p>
    </div>
  );
}
