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
    <section className="bg-[#F8D3F6] px-4 sm:px-8 lg:px-16 py-12 sm:py-16 flex flex-col gap-10 items-center">
      {/* Heading */}
      <div className="flex flex-col gap-4 items-center max-w-xl text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-sans">
          Why choose us?
        </h2>
        <p className="text-sm sm:text-base text-[#1E2D3B] font-inter px-4 sm:px-16">
          We’re more than a service — we’re a support system.
        </p>
      </div>

      {/* Features */}
      <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {chooseUs.map(({ title, description, index }) => (
          <div
            key={index}
            className="flex flex-col gap-3 items-center text-center px-4 sm:px-6"
          >
            <div className="text-3xl sm:text-4xl font-bold">{index}</div>
            <h3 className="font-sans font-medium text-xl sm:text-2xl">
              {title}
            </h3>
            <p className="font-inter text-sm sm:text-base text-black/50">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
