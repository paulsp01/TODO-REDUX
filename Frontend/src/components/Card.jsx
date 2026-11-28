import React from "react";


const Card = ({ title,count,para, icon, color }) => {

 
  const colorMap = {
    purple:
      "border-purple-600 bg-purple-600/20 text-purple-500 rounded-lg",
    emerald:
      "border-emerald-600 bg-emerald-600/20 text-emerald-500 rounded-lg",
    amber:
      "border-amber-600 bg-amber-600/20 text-amber-500 rounded-lg",
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 flex items-center gap-4 hover:border-slate-600 transition-all duration-300">
      
      <div
        className={`p-3 border flex items-center justify-center ${colorMap[color]}`}
      >
        {icon}
      </div>

    
      <div className="flex-1 min-w-0">
        <h2 className="text-base md:text-lg font-medium text-slate-100">
          {title}
        </h2>

        <h1 className="text-2xl md:text-3xl font-bold text-white">
          {count}
        </h1>

        <p className="text-sm text-slate-400 break-words">
          {para}
        </p>
      </div>
    </div>
  );
};

export default Card;