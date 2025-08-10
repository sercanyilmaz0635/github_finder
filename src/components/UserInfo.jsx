import React from "react";
import UserText from "./UserText";

import UserLocation from "./UserLocation";
import UserSocial from "./UserSocial";
const UserInfo = () => {
  return (
    <div className=" bg-white w-full rounded-2xl p-6 flex flex-col">
      <UserText />
      <UserLocation />
      <UserSocial />
    </div>
  );
};

export default UserInfo;
