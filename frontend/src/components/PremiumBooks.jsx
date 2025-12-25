import React from "react";
import list from "../../public/list.json"
import Cards from "../components/Cards"
import {Link} from "react-router-dom"

function PremiumBooks() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div className="mt-25 items-center justify-center text-center">
          <h1 className="text-2xl md:text-4xl">
            We're delighted to have you{" "}
            <span className="text-pink-500">here! :)</span>{" "}
          </h1>
          <p className="my-5">
            Our Premium Books collection offers carefully selected titles from
            renowned authors across self-help, technology, fiction, and
            academics. These books provide deeper insights, high-quality
            content, and long-term value for readers who want to learn, grow,
            and excel. Each premium book is designed to deliver expert
            knowledge, practical guidance, and an engaging reading experience.
            Invest in premium reading to upgrade your skills, mindset, and
            understanding.
          </p>
          <Link to="/"> 
          <button className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300 cursor-pointer">Back</button>
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4">
          {
            list.map((item)=>(
              <Cards key={item.id} item={item}/>
            ))
          }
        </div>
      </div>
    </>
  );
}

export default PremiumBooks;
