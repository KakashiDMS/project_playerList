import players from "../../players";
import Player from "./Player";

const PlayersList = () => {
  return (
    <div className="min-h-screen bg-amber-100 p-8 w-full overflow-hidden">
      <h1 className="text-3xl font-bold text-yellow-400 text-center mb-10">
        FIFA PLAYER CARDS
      </h1>

      <div className="flex  justify-center gap-8 w-dvw">
        {players.map((player) => (
          <Player
            key={player.jerseyNumber + player.name}
            name={player.name}
            team={player.team}
            nationality={player.nationality}
            jerseyNumber={player.jerseyNumber}
            age={player.age}
            image={player.image}
          />
        ))}
      </div>
    </div>
  );
};

export default PlayersList;
