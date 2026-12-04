const Player = ({ name, team, nationality, jerseyNumber, age, image }) => {
  return (
    <div className="flex flex-col gap-2.5 rounded-2xl  p-1.5 bg-auto">
      <img
        src={image}
        alt={name}
        className="w-70 h-87.5 object-cover  mb-5 rounded-t-xl"
      />
      <h2 className="text-3xl font-bold text-amber-300"> {name} </h2>
      <h2 className="text-2xl font-light text-blue-700">
        Jersey Number: {jerseyNumber}
      </h2>

      <h2 className="text-2xl font-light text-blue-700">Team: {team}</h2>
      <h2 className="text-2xl font-light text-blue-700">
        Nationality: {nationality}
      </h2>
      <h2 className="text-2xl font-light text-blue-700">Age: {age} </h2>
    </div>
  );
};

export default Player;
