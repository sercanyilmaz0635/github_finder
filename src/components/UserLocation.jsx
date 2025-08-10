import React from "react";
import { TiLocation } from "react-icons/ti";
import { FaRegUser } from "react-icons/fa";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { FiUsers } from "react-icons/fi";
const UserLocation = () => {
  return (
    <div className="flex items-center justify-center border border-gray-300 mt-4 rounded-2xl p-2 gap-2 overflow-visible text-xs">
      <div className="flex items-center gap-2 px-2 py-1 flex-1 min-w-0">
        <TiLocation className="size-5 sm:size-6" />
        <span className="truncate whitespace-nowrap">Türkiye</span>
      </div>
      <div className="flex items-center gap-2 px-2 py-1 flex-1 min-w-0">
        <FaRegUser className="size-5 sm:size-6" />
        <span className="truncate whitespace-nowrap">K.Adi</span>
      </div>
      <div className="flex items-center gap-2 px-2 py-1 flex-1 min-w-0">
        <HiOutlineDocumentReport className="size-5 sm:size-6" />
        <span className="truncate">0</span>
      </div>
      <div className="flex items-center gap-2 px-2 py-1 flex-1 min-w-0">
        <FiUsers className="size-5 sm:size-6" />
        <span className="truncate">0</span>
      </div>
    </div>
  );
};

export default UserLocation;
