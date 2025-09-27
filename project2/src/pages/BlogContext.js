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