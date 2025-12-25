import React from "react";

function Cards({ item }) {
  return (
    <>
      <div>
        <div className="dark:border card bg-base-100 w-80 shadow-sm my-8 hover:scale-105 duration-500 shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)]">
          <figure>
            <img
              src={item.image}
              alt={item.name}
              onError={(e) => {
                e.target.src = "https://media.istockphoto.com/id/2218448836/photo/ai-technology-and-knowledge-explosion-from-open-book-artificial-intelligence-concept.jpg?s=2048x2048&w=is&k=20&c=rgUpkB0RXD2SEIF0EosoW7ndVxBjPbrkNXqJl87V8Po=";
              }}
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {item.title}
              <div className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-600 px-2 py-0.5 rounded-full text-xs font-medium">
  ★ {item.rating}
</div>

            </h2>
            <p>
              {item.description}
            </p>
            <div className="card-actions justify-between">
              <div className="badge badge-outline">{`₹${item.price}`}</div>
              <div className=" badge badge-outline hover:bg-pink-500 duration-200 outline-none h-8 hover:text-white cursor-pointer">Buy Now</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;
