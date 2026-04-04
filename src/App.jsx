import { use, useState } from "react";
import "./App.css";
import Navbar from "./components/ui/Navbar";
import Banner from "./components/ui/Banner";
import Players from "./components/players/Players";
import SelectPlayers from "./components/players/SelectPlayers";
import Footer from "./components/ui/Footer";

const getPlayerData = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

const playerDataPromise = getPlayerData();

function App() {
  const playerLenth = use(playerDataPromise);
  const [coin, setCoin] = useState(50000000);
  const [playerSelect, setPlayerSelect] = useState([]);
  const [activeTab, setActiveTab] = useState("Available");

  const handleTab = (tabName) => {
    setActiveTab(tabName);
  };

  return (
    <div>
      <Navbar coin={coin} />
      <Banner />

      <div className="container mx-auto flex justify-between items-center mt-5 mb-5">
        <h1 className="font-bold text-2xl">
          {activeTab === "Available"
            ? "Available Players"
            : `Selected Players (${playerSelect.length}/${playerLenth.length})`}
        </h1>
        <div className="tabs tabs-box bg-white">
          <input
            type="radio"
            name="my_tabs_1"
            className={`tab ${activeTab === "Available" ? "bg-[#E7FE29]" : ""}  border border-[#E8E8E8] rounded-l-full`}
            aria-label="Available"
            onClick={() => handleTab("Available")}
            defaultChecked
          />
          <input
            type="radio"
            name="my_tabs_1"
            className={`tab ${activeTab === "Selected" ? "bg-[#E7FE29]" : ""}  border border-[#E8E8E8] rounded-r-full`}
            aria-label={`Selected (${playerSelect.length})`}
            onClick={() => handleTab("Selected")}
          />
        </div>
      </div>
      {activeTab === "Available" && (
        <Players
          playerDataPromise={playerDataPromise}
          playerSelect={playerSelect}
          setPlayerSelect={setPlayerSelect}
          coin={coin}
          setCoin={setCoin}
        />
      )}
      {activeTab === "Selected" && (
        <SelectPlayers
          playerSelect={playerSelect}
          setPlayerSelect={setPlayerSelect}
          coin={coin}
          setCoin={setCoin}
          handleTab={handleTab}
        />
      )}
      <Footer />
    </div>
  );
}

export default App;
