type PlayerInfoProps = {
  name: string;
  color: string;
};

function PlayerInfo({ name, color }: PlayerInfoProps) {
  return (
    <div className="info">
      <p>
        {name}, {color}
      </p>
    </div>
  );
}

export default PlayerInfo;
