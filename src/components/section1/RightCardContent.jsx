import React from "react";
import { ArrowRight } from "lucide-react";

const RightCardContent = ({ user, index }) => {

  const buttonColors = {
    blue: "bg-blue-600",
    green: "bg-green-600",
    orange: "bg-orange-500",
  };

  return (
    <div className="absolute inset-0 z-10 flex h-full w-full flex-col justify-between p-6">
      <h2 className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-bold">
        {index + 1}
      </h2>

      <div>
        <p className="mb-8 text-lg leading-relaxed text-white">
          {user.intro}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <button
          className={`${buttonColors[user.color]} rounded-full px-6 py-2 text-white font-medium`}
        >
          {user.Tag}
        </button>

        <button
          className={`${buttonColors[user.color]} rounded-full p-3 text-white`}
        >
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default RightCardContent;