
export default function AuthenticateSkillsSection() {
  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative w-full md:w-1/3 h-[400px] md:h-[500px]">
            <div className="absolute top-0 left-0 w-[80%] h-[80%] transform -rotate-12 hover:-rotate-6 transition-transform duration-300 z-10 hover:z-20">
              <img
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                className="rounded-lg object-cover w-full h-full animate-float-delay-2"
              />
            </div>
            <div className="absolute bottom-0 left-[10%] w-[80%] h-[80%] transform -rotate-6 hover:rotate-0 transition-transform duration-300 z-0 hover:z-20">
              <img
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                className="rounded-lg object-cover w-full h-full animate-float-delay-1"
              />
            </div>
          </div>

          <div className="w-full md:w-1/3 text-center my-8 md:my-0 z-20">
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700">
              SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our secure testing centers provide authenticated skill assessments, giving you instant access to verified reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          <div className="relative w-full md:w-1/3 h-[400px] md:h-[500px]">
            <div className="absolute top-0 right-0 w-[80%] h-[80%] transform rotate-9 hover:rotate-6 transition-transform duration-300 z-10 hover:z-20">
              <img
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                className="rounded-lg object-cover w-full h-full animate-float"
              />
            </div>
            <div className="absolute bottom-0 right-[10%] w-[80%] h-[80%] transform rotate-6 hover:rotate-0 transition-transform duration-300 z-0 hover:z-20">
              <img
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                className="rounded-lg object-cover w-full h-full animate-float-delay-2"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
