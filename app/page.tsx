import posts from "./data/posts.json";

export default function Home() {
    return (
        <main style={{
            maxWidth: 600,
            margin: "40px auto",
            fontFamily: "sans-serif"
        }}>
            <h1 style={{ textAlign: "center" }}>MyGram 📸</h1>

            {posts.map((post: any) => (
                <div key={post.id} style={{
                    border: "1px solid #ddd",
                    borderRadius: 10,
                    marginBottom: 20,
                    overflow: "hidden",
                    background: "#fff"
                }}>

                    <img
                        src={post.image}
                        style={{ width: "100%", height: 400, objectFit: "cover" }}
                    />

                    <div style={{ padding: 12 }}>
                        <b>{post.author}</b>
                        <p>{post.caption}</p>
                        <small>❤️ {post.likes} likes • {post.timestamp}</small>
                    </div>

                </div>
            ))}

        </main>
    );
}