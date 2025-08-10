import React from "react";
import { BiWorld } from "react-icons/bi";
import { FaGithub } from "react-icons/fa";
import { MdOutlineStarOutline } from "react-icons/md";
import { BiText } from "react-icons/bi";

const UserSocial = () => {
  return (
    <div className="flex flex-col justify-between items-start border border-gray-300 mt-4 rounded-2xl p-1">
      <div className="flex justify-between items-center p-3 rounded-2xl gap-3">
        <BiWorld className="size-6" />
        <span>Turkiye</span>
      </div>
      <div className="flex justify-between items-center p-3 rounded-2xl gap-3">
        <FaGithub className="size-6" />
        <span>K.Adi</span>
      </div>
      <div className="flex justify-between items-center p-3 rounded-2xl gap-3">
        <MdOutlineStarOutline className="size-6" />
        <span>0</span>
      </div>
      <div className="flex justify-between items-center p-3 rounded-2xl gap-3">
        <BiText className="size-6" />
        <span>0</span>
      </div>
    </div>
  );
};

export default UserSocial;
