import React from "react";

const UserText = () => {
  return (
    <div className="flex flex-row max-[500px]:flex-col  items-center justify-between sm:justify-around md:justify-between gap-3">
      <div className="w-32 h-32">
        <img
          src="https://placehold.co/200x200"
          className="w-full h-full rounded-2xl"
        />
      </div>

      <div className=" w-full  md:w-8/12 ">
        <h2 className="text-2xl font-bold">Kullanıcı Adı</h2>
        <span className="text-xs italic font-semibold">@KullaniciAdi</span>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi quam
          eveniet ut similique. Asperiores sit qui magni architecto consectetur
          nam laudantium iusto consequatur voluptatibus
        </p>
      </div>
    </div>
  );
};

export default UserText;
