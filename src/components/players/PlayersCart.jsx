import React from "react";
import { Flag, User } from "lucide-react";
import { toast } from "react-toastify";

const PlayersCart = ({
  player,
  playerSelect,
  setPlayerSelect,
  coin,
  setCoin,
}) => {
  const [loading, setLoading] = React.useState(true);

  const handleChoosePlayer = (player) => {
    const isAlreadySelected = playerSelect.find(
      (selected) => selected.playerName === player.playerName,
    );

    if (isAlreadySelected) {
      toast.error(`${player.playerName} is already in your team!`);
      return;
    }

    if (coin < player.price) {
      toast.error("Not enough coins to purchase this player!");
      return;
    }

    let remainingCoin = coin - player.price;

    setCoin(remainingCoin);
    setPlayerSelect([...playerSelect, player]);
    toast.success(`${player.playerName} successfully added`);
  };

  return (
    <div>
      <div className="flex flex-col h-full space-y-4 p-6 border border-[#E8E8E8] rounded-lg bg-gray-50">
        <div className="relative flex flex-col">
          {loading && (
            <span className="loading loading-spinner loading-lg absolute"></span>
          )}
          <img
            src={player.playerImg}
            alt=""
            onLoad={() => setLoading(false)}
            className={loading ? "opacity-0" : "opacity-100 transition-opacity"}
          />
        </div>
        <div className="flex items-center gap-3 font-bold text-2xl">
          <User size={30} color="black" strokeWidth={2} />
          <p>{player.playerName}</p>
        </div>

        <div className="flex justify-between">
          <div className="flex items-center gap-3">
            <Flag size={30} color="black" strokeWidth={2} />
            <p>{player.playerCountry}</p>
          </div>
          <span className="bg-[#e7e3e3] text-black rounded-xl py-1 px-3">
            {player.playerType}
          </span>
        </div>
        <hr className="bg[#131313] opacity-10" />
        <p>Rating: {player.rating}</p>
        <div className="flex justify-between items-center">
          <span className="font-semibold">{player.battingStyle}</span>
          <span className="">{player.bowlingStyle}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-semibold">Price: ${player.price}</span>
          <button
            onClick={() => handleChoosePlayer(player)}
            className="btn border border-[#E8E8E8] rounded-xl py-1 px-3"
          >
            Choose Player
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayersCart;
