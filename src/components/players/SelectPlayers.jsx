import { Trash } from "lucide-react";
import React from "react";
import { toast } from "react-toastify";

const SelectPlayers = ({
  playerSelect,
  setPlayerSelect,
  coin,
  setCoin,
  handleTab,
}) => {
  const deletebtnhandle = (item) => {
    const filterPlayer = playerSelect.filter((p) => p !== item);
    setPlayerSelect(filterPlayer);
    const newCoin = coin + item.price;
    setCoin(newCoin);
    toast.success("Delete Successfully");
  };

  return (
    <div className="container mx-auto">
      {playerSelect.length === 0 ? (
        <p className="min-h-70 flex justify-center items-center shadow rounded-xl">
          Your Selected player is empty
        </p>
      ) : (
        <div>
          {playerSelect.map((item, index) => {
            return (
              <div key={index}>
                <div className="flex justify-between items-center p-3 border border-[#E8E8E8] rounded-lg">
                  <div className="flex justify-center items-center gap-4">
                    <img
                      className="w-18 h-18 rounded-lg"
                      src={item.playerImg}
                      alt=""
                    />
                    <div className="flex flex-col">
                      <span className="font-bold text-[20px]">
                        {item.playerName}
                      </span>
                      <span className="text-gray-400">{item.playerType}</span>
                    </div>
                  </div>
                  <div
                    onClick={() => deletebtnhandle(item)}
                    className="hover:bg-red-200 cursor-pointer p-2 rounded-full transition"
                  >
                    <Trash size={30} color="red" strokeWidth={2} />
                  </div>
                </div>
              </div>
            );
          })}

          <div className="border border-[#E8E8E8] rounded-lg p-1 mt-6 hover:bg-[#E7FE29] w-fit transition">
            <button
              onClick={() => handleTab("Available")}
              className="bg-[#E7FE29] text-black p-2 rounded-lg"
            >
              Add More Player
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectPlayers;
