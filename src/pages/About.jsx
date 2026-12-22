import { Target, Eye, BookOpen, Users } from "lucide-react";

function About() {
  const steps = [
    {
      number: "01",
      title: "Explore",
      description: "Browse learning resources and skill categories.",
    },
    {
      number: "02",
      title: "Save",
      description: "Keep useful resources in your personal learning list.",
    },
    {
      number: "03",
      title: "Progress",
      description: "Mark completed resources and monitor your progress.",
    },
  ];

  return (
    <>
      {/* Hero section */}
      <section className="bg-brand text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-teal-300 font-semibold mb-4">
            ABOUT SKILLAID
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Making Learning Easier for Everyone
          </h1>

          <p className="text-gray-300 text-lg leading-8">
            SkillAid is a learning resource discovery platform designed to
            help people find useful educational materials and develop
            practical skills.
          </p>
        </div>
      </section>

      {/* Who we are */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          <div>
            <h2 className="text-3xl font-bold text-brand mb-4">
              Who We Are
            </h2>

            <p className="text-muted leading-8 mb-4">
              SkillAid brings learning resources together in one organized
              platform. Instead of searching across different websites
              without direction, learners can explore resources based on
              their interests and learning goals.
            </p>

            <p className="text-muted leading-8">
              Our goal is to make it easier for learners to discover
              educational opportunities and take responsibility for their
              personal development.
            </p>
          </div>

          <div className="bg-accent/10 border border-border rounded-2xl p-10">
            <BookOpen size={45} className="text-accent mb-5" />

            <h3 className="text-2xl font-bold text-brand mb-4">
              Learning Without Limits
            </h3>

            <p className="text-muted leading-7">
              Discover resources in programming, data analysis, business,
              design and digital skills.
            </p>
          </div>

        </div>
      </section>

      {/* Mission and vision */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand mb-3">
              Our Purpose
            </h2>

            <p className="text-muted">
              The principles that guide the SkillAid platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

            <div className="border border-border rounded-xl p-8">
              <Target className="text-accent mb-5" size={35} />

              <h3 className="text-xl font-bold text-brand mb-3">
                Our Mission
              </h3>

              <p className="text-muted leading-7">
                To make it easier for people to discover accessible learning
                resources and develop knowledge and practical skills.
              </p>
            </div>

            <div className="border border-border rounded-xl p-8">
              <Eye className="text-accent mb-5" size={35} />

              <h3 className="text-xl font-bold text-brand mb-3">
                Our Vision
              </h3>

              <p className="text-muted leading-7">
                To become a useful platform that supports continuous
                learning, personal growth and skills development.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* How SkillAid works */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center max-w-2xl mx-auto">
          <Users size={40} className="text-accent mx-auto mb-5" />

          <h2 className="text-3xl font-bold text-brand mb-3">
            How SkillAid Works
          </h2>

          <p className="text-muted leading-7">
            Explore categories, find useful learning materials, save the
            resources you like and track your progress through your personal
            learning page.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
          {steps.map(function (step) {
            return (
              <div
                key={step.number}
                className="bg-surface border border-border rounded-xl p-7 hover:shadow-md transition-shadow"
              >
                <p className="text-accent text-2xl font-bold mb-4">
                  {step.number}
                </p>

                <h3 className="text-lg font-bold text-brand mb-2">
                  {step.title}
                </h3>

                <p className="text-muted leading-6">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </section>
    </>
  );
}

export default About;