import React from "react";
import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
const Github = () => {
    const data=useLoaderData();
//   const [data, setdata] = useState("");
//   useEffect(() => {
//     fetch("https://api.github.com/users/AvnishRao11")
//       .then((res) => res.json())
//       .then((data) => setdata(data));
//   }, []);
  return (
    <div className="text-white bg-gray-500 text-3xl m-5 text-center ">
      GithubFollowers : {data.followers}
      <img className="h-50 w-50 ml-150 m-5 rounded-xl" src={data.avatar_url} alt="Git Picture " />
    </div>
  );
};

export default Github;

export const githubInfoUser=async()=>{
    const response=await fetch("http://api.github.com/users/AvnishRao11")
    return response.json();
}