import { useState } from "react";
function PostForm() {
  const [formData, setFormData] = useState({
    author: "",
    title: "",
    body: "",
    public: false,
  });
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();
      console.log("Post inviato:", data);
      setFormData({
        author: "",
        title: "",
        body: "",
        public: false,
      });
    } catch (error) {
      console.error("Errore:", error);
    }
  };
  return (
    <div>
      <h1>Crea un nuovo Post</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Author:</label>
          <input
            type="text"
            value={formData.author}
            onChange={(e) =>
              setFormData({ ...formData, author: e.target.value })
            }
          />
        </div>

        <div>
          <label>Title:</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />
        </div>

        <div>
          <label>Body:</label>
          <textarea
            value={formData.body}
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
          />
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              checked={formData.public}
              onChange={(e) =>
                setFormData({ ...formData, public: e.target.checked })
              }
            />
            Pubblica
          </label>
        </div>

        <button type="submit">Invia</button>
      </form>
    </div>
  );
}
export default PostForm;
