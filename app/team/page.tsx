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
        description="We are fortunate and proud to have a dedicated team whose skills,
                expertise, and compassion are dedicated to helping those
                facing challenging and intricate mental health conditions."
      />
      <section className="padding mb-zero">
        <div className="mt-[-560px] md:mt-[-72%] mmd:mt-[-35%] xl:mt-[-18%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[20px] md:gap-x-[32px] xl:gap-x-[34px]  gap-y-[40px] md:gap-y-[80px] xl:gap-y-[160px]">
          {TeamMembers.map((member) => (
            <div key={member.name}>
              <TeamCard
                name={member.name}
                image={member.image}
                occu={member.occu}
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
