import React from "react";
import { BlogProvider } from "./BlogContext";

function Home() {
  return (
  <BlogProvider>
    <h1>Welcome to homepage</h1>;
  </BlogProvider>
   
  );

}


export default Home;
