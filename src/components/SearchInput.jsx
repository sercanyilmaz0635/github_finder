import React from "react";

const SearchInput = () => {
  return (
    <div className="w-full shadow-2xl bg-white rounded-2xl flex mt-20 ">
      <input
        type="text"
        placeholder="Github Username..."
        className=" text-1xl p-8 rounded-l-2xl outline-none border-none w-full"
      />
      <button className="text-1xl p-6  rounded-r-2xl border-l bg-green-400 text-white">
        Ara
      </button>
    </div>
  );
};

export default SearchInput;
