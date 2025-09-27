

// import React from "react";
// import Header from "./components/Header";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

// function App() {
//   return (
//     <>
//       <Header />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="*" element={<h2>Page Not Found</h2>} />
//       </Routes>
//     </>
//   );
// }

// export default App;

import React, {  createContext, useState } from "react";

export const BlogContext =createContext();

export const BlogProvider = ({ children }) => {
    const [blogs, setBlogs] = useState([]);

    const addBlog = (title, body) => {
        const newBlog = { id: Date.now(), title, body };
        setBlogs([...blogs, newBlog]);
    };

    return (
        <BlogContext.Provider value={{ blogs, addBlog }}>
            {children}
        </BlogContext.Provider>
    );
};