import React from "react";
import RightCardContent from "./RightCardContent";

const RightCard = ({ user, index }) => {
  return (
    <div className="relative h-full w-60 shrink-0 overflow-hidden rounded-2xl">
      <img
        className="h-full w-full object-cover"
        src={user.img}
        alt=""
      />

      <RightCardContent
        user={user}
        index={index}
      />
    </div>
  );
};

export default RightCard;