const chooseUs = [
  {
    index: "01",
    title: "Expert Evaluations & Guidance",
    description:
      "Our team provides thorough, compassionate assessments (CMDE) and walks you through every step of the process with clarity.",
  },
  {
    index: "02",
    title: "Support That Feels Personal",
    description:
      "We see every family and agency as a partner. You’re not just a case file — you're part of our community.",
  },
  {
    index: "03",
    title: "Flexible Booking Options",
    description:
      "Choose in-person or telehealth sessions at times that work best for you, with secure Zoom links and clear confirmations.",
  },
];

export default function Choose() {
  return (
    <section className="p-16 bg-[#F8D3F6] flex flex-col gap-10 items-center justify-center">
      <div className="flex flex-col gap-5 items-center justify-center">
        <h2 className="text-4xl font-semibold font-sans">Why choose us?</h2>
        <p className="text-base text-[#1E2D3B] font-inter px-16">
          We’re more than a service — we’re a support system.
        </p>
      </div>
      <div className="flex gap-5">
        {chooseUs.map(({ title, description, index }) => {
          return (
            <div
              key={index}
              className="flex flex-col gap-3 text-center items-center justify-center"
            >
              <h1 className="font-bold text-3xl">{index}</h1>
              <h1 className="font-sans font-medium text-2xl">{title}</h1>
              <p className="font-inter text-black/50">{description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
