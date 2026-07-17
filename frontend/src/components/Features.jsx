function Features() {

  const features = [
    "ATS Score",
    "Skill Extraction",
    "Missing Skills",
    "Keyword Match",
    "Resume Suggestions",
    "PDF Resume Upload"
  ];

  return (

    <section className="max-w-6xl mx-auto py-20">

      <h2 className="text-4xl font-bold text-center mb-12">
        Features
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {features.map((item) => (

          <div
            key={item}
            className="bg-white rounded-xl shadow-md p-8 text-center"
          >

            <h3 className="text-xl font-semibold">
              {item}
            </h3>

          </div>

        ))}

      </div>

    </section>

  );
}

export default Features;
