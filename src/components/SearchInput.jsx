import React, { useState } from "react";

const SearchInput = ({ setUserData1 }) => {
  // const props = { setUserData1: setUserData };
  // const { setUserData1 } = props;

  // console.log(props);
  const [username, setUsername] = useState(null);

  const handleChangeInput = (data) => {
    if (data === "") return;
    setUsername(data);
  };

  const getUserData = async () => {
    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) {
        throw new Error(`Hatalarrr: ${res.status}`);
      }
      const data = await res.json();
      setUserData1(data);
      console.log(data);
    } catch (error) {
      console.error("Veri çekilirken hata oluştu len", error);
    }
  };

  return (
    <div className="w-full shadow-2xl bg-white rounded-2xl flex mt-20 ">
      <input
        onChange={(e) => handleChangeInput(e.target.value)}
        type="text"
        placeholder="Github Username..."
        className="placeholder:italic text-1xl p-8 rounded-l-2xl outline-none border-none w-full"
      />
      <button
        onClick={getUserData}
        className="text-1xl p-6  rounded-r-2xl border-l bg-green-400 text-white cursor-pointer"
      >
        Ara
      </button>
    </div>
  );
};

export default SearchInput;
