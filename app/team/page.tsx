import TeamCard from "@/components/cards/TeamCard";
import HeaderWrapper from "@/components/shared/HeaderWrapper";
import Navbar from "@/components/shared/navbar/Navbar";
import { TeamMembers } from "@/constants";

const TeamPage = () => {
  return (
    <main className="relative">
      <Navbar transparent={true} />
      <HeaderWrapper
        title="Meet the Team"
        description="We boast of a dedicated team of mental health professionals who are committed to the overall well-being of our clients"
      />
      <section className="padding mb-zero">
        <div className="mt-[-15%] xl:mt-[-10%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[20px] md:gap-x-[32px] xl:gap-x-[34px]  gap-y-[30px] md:gap-y-[70px] xl:gap-y-[90px]">
          {TeamMembers.map((member) => (
            <div key={member.name}>
              <TeamCard
                name={member.name}
                image={member.image}
                occu={member.occu}
                occuTwo={member.occuTwo}
                position={member.position}
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default TeamPage;
