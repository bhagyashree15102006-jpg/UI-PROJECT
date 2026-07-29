import React from "react";
import RightCard from "./RightCard";

const RightContent = ({ users }) => {
  return (
    <div id='right' className="h-full flex rounded-4xl overflow-x-auto flex-nowrap gap-10 p-2 w-3/4">
      {users.map((user, index) => (
        <RightCard
          key={index}
          user={user}
          index={index}
        />
      ))}
    </div>
  );
};

export default RightContent;