// Card.jsx

import React from "react";

const Card = ({ title, id, completed }) => {
  return (
    <div className="w-[350px] gap-8 bg-slate-900 align-center text-white p-6 rounded-3xl border border-slate-700 shadow-2xl mt-5 hover:scale-105 duration-300">

      {/* Top */}
      <div className="flex justify-between items-center mb-5">

        <span className="bg-slate-800 px-4 py-2 rounded-xl text-sm font-semibold">
          ID : {id}
        </span>

        <span
          className={`px-4 py-2 rounded-xl text-sm font-bold ${
            completed
              ? "bg-green-500"
              : "bg-red-500"
          }`}
        >
          {completed ? "True" : "False"}
        </span>

      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold leading-9">
        {title}
      </h1>

    </div>
  );
};

export default Card;