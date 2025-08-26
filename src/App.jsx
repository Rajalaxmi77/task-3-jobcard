// import './App.css';
import JobList from "./JobList";
import React, { useState, useEffect } from "react";

function BlogList({ blogs, typeParam }) {
  const [showFull, setShowFull] = useState({});
  const [displayBlogs, setDisplayBlogs] = useState([]);
  const [isSorted, setIsSorted] = useState(false);
  // Keep original order for reverting unsort
  const [originalBlogs, setOriginalBlogs] = useState([]);

  useEffect(() => {
    // Filter blogs based on typeParam
    const filtered =
      typeParam === "all"
        ? blogs
        : blogs.filter((blog) => blog.type === typeParam);

    setOriginalBlogs(filtered); // keep original filtered order
    setDisplayBlogs(filtered);
    setShowFull({});     //reset showfull
    setIsSorted(false); // reset sorting when type changes
  }, [blogs, typeParam]);

  const toggleShowFull = (id) => {
    setShowFull((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getDescription = (desc, id) => {
    if (showFull[id]) return desc;
    return desc.length > 90 ? desc.slice(0, 90) + "....." : desc;
  };

  const toggleSort = () => {
    if (!isSorted) {
      // sort ascending
      const sorted = [...displayBlogs].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
      setDisplayBlogs(sorted);
    } else {
      // revert to original
      setDisplayBlogs(originalBlogs);
    }
    setIsSorted(!isSorted);
  };

  return (
    <div>
      <h2>Blog List</h2>
      <button className="sort-button" onClick={toggleSort}>{isSorted ? "Unsort" : "Sort By Name"}</button>
      {displayBlogs.length === 0 ? (
        <p>No blogs found</p>
      ) : (
        displayBlogs.map((blog) => (
          <div key={blog.id} style={{ marginBottom: "20px" }}>
            <h3>{blog.name}</h3>
            {blog.image && (
              <img
                src={blog.image}
                alt={blog.name}
                style={{ width: "200px", height: "auto" }}
              />
            )}
            <p>{getDescription(blog.description, blog.id)}</p>
            <button onClick={() => toggleShowFull(blog.id)}>
              {showFull[blog.id] ? "Show Less" : "Show Full"}
            </button>
            <br />
            <small>Type: {blog.type}</small>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

// const blogsData = [
//   {
//     id: 1,
//     name: "RCreola Katherine Johnson",
//     description:
//       "Electromagnetism theory and Nobel Prize contributions in physics. React is a JavaScript library for building user interfaces. It lets you create reusable UI components.",
//     type: "physicist",
//     image: "https://i.imgur.com/MK3eW3A.jpg",
//   },
//   {
//     id: 2,
//     name: "Mario José Molina-Pasquel Henríquez",
//     description:
//       "Eating healthy is important for maintaining good health. A balanced diet includes fruits, vegetables, and proteins.",
//     type: "chemist",
//     image: "https://i.imgur.com/mynHUSa.jpg",
//   },
//   {
//     id: 3,
//     name: "Mohammad Abdus Salam",
//     description:
//       "White dwarf star mass calculations and astrophysics research. React offers advanced features like hooks, context API, and suspense. These features make state management easier.",
//     type: "physicist",
//     image: "https://i.imgur.com/bE7W1ji.jpg",
//   },
//   {
//     id: 4,
//     name: "bPercy Lavon Julian",
//     description:
//       "Pioneering cortisone drugs, steroids and birth control pills. Spaceflight calculations and major contributions to NASA mission.",
//     type: "mathematician",
//     image: "https://i.imgur.com/bE7W1ji.jpg",
//   },
  
// ];

export default function App() {
  // const [selectedType, setSelectedType] = useState("all");

  return (
    <div>
      <JobList/>
      {/* <h1>Scientists</h1>
      <select
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
      >
        <option value="all">All</option>
        <option value="physicist">Physicist</option>
        <option value="chemist">Chemist</option>
        <option value="mathematician">Mathematician</option>
      </select>

      <BlogList blogs={blogsData} typeParam={selectedType} /> */}
    </div>
  );
}
