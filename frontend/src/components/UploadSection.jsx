function UploadSection() {
  return (

    <section className="flex justify-center mt-10">

      <div className="bg-white rounded-2xl shadow-xl p-10 w-[700px]">

        <h2 className="text-3xl font-semibold mb-6">
          Upload Resume
        </h2>

        <input
          type="file"
          className="w-full border rounded-lg p-3"
        />

        <textarea
          rows="8"
          placeholder="Paste Job Description here..."
          className="border rounded-lg w-full mt-6 p-4"
        />

        <button
          className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
        >
          Analyze Resume
        </button>

      </div>

    </section>

  );
}

export default UploadSection;