import { useState } from 'react';
import type { Post } from '../Types/type';

let cachedPosts: Post[] | null = null;

function Home() {
  // 1️⃣ State to store posts and loading status
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const fetchData = async () => {
    if (cachedPosts) {
      // Use cached result
      setPosts(cachedPosts);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data: Post[] = await response.json();
      const sliceData = data.slice(0, 5);

      cachedPosts = sliceData; // save to cache
      console.log(sliceData);
      setPosts(sliceData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // 3️⃣ UI: show loading or posts
  if (loading) {
    setTimeout(async () => {
      fetchData();
    }, 2000); // 2000ms = 2 seconds
    return <p>Loadingssssssss data...</p>;
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h1>🏠 Home Page</h1>
      <h2>All Posts</h2>

      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>User ID</th>
              <th>Title</th>
              <th>Body</th>
            </tr>
          </thead>
          <tbody>
            {posts.slice(0, 10).map((post) => (
              <tr key={post.id}>
                <td>{post.id}</td>
                <td>{post.userId}</td>
                <td>{post.title}</td>
                <td>{post.body}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Home;
