
import React, { use } from "react";
import PlayersCart from "./PlayersCart";

const Players = ({
  playerDataPromise,
  playerSelect,
  setPlayerSelect,
  coin,
  setCoin
}) => {
  const playerDatas = use(playerDataPromise);

  return (
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
      {playerDatas.map((player, index) => {
        return (
          <PlayersCart
            key={index}
            player={player}
            playerSelect={playerSelect}
            setPlayerSelect={setPlayerSelect}
            coin={coin}
            setCoin={setCoin}
          />
        );
      })}
    </div>
  );
};

export default Players;
