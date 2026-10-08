import React from "react";

function CardAdmin({ label, icon, value, color, bg }) {
  return (
    <div className="bg-white shadow-md max-w-[30%] flex-auto p-6 border rounded-md">
      <div className="flex justify-between">
        <h1 className="text-[#141063] w-[50%]">{label}</h1>
        <i
          className={`mdi border text-3xl p-2 flex justify-center items-center -translate-y-1 rounded-full w-[52px] h-[52px] ${icon} ${color} ${bg}`}
        />
      </div>
      <h1 className={`text-3xl font-bold ${color}`}>
        {value ? value : "00"}{" "}
        {label === "Equipements" ? (
          <small className="text-sm">pièces</small>
        ) : (
          ""
        )}
      </h1>
    </div>
  );
}

export default CardAdmin;
