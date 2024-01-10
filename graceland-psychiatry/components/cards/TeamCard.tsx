import Image from "next/image";

interface TeamCardProps {
  name: string;
  position: string;
  occu: string;
  image: string;
}
const TeamCard = ({ image, name, position, occu }: TeamCardProps) => {
  const divStyle = {
    backgroundImage: `url(${image})`,
    backgroundColor: "rgba(211, 211, 211, 0.5)", // Light gray with 50% opacity
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  };
  return (
    <div
      style={divStyle}
      className={`w-full h-[300px] sx:h-[320px] sm:h-[400px] mmd:h-[490px] rounded-[57.279px] flex p-6 md:p-10  items-end text-white relative`}
    >
      <div className="w-full h-full absolute top-0 left-0 bg-gradient-to-b from-transparent via-transparent to-black bg-opacity-0 rounded-[57.279px]" />
      <div className=" flex flex-col gap-[10px] z-10 w-full">
        <h3 className="h4-semibold">{name}</h3>
        <>
          <h6 className="base-medium max-w-[329px]">
            <span>{position}</span>
            <br />
            <span>{occu}</span>
          </h6>
        </>
      </div>
    </div>
  );
};

export default TeamCard;
