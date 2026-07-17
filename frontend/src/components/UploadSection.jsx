import { useState } from "react";
import API from "../api";

function UploadSection() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a resume PDF.");
      return;
    }

    if (!jobDescription.trim()) {
      alert("Please enter a job description.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("job_description", jobDescription);

    try {
      setLoading(true);

      const response = await API.post("/analyze-resume/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-5xl mx-auto p-8">

      <h1 className="text-4xl font-bold text-center mb-8">
        AI Resume Analyzer
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-8">

        {/* Upload Resume */}

        <label className="text-lg font-semibold">
          Upload Resume (PDF)
        </label>

        <input
          type="file"
          accept=".pdf"
          className="w-full border rounded-lg p-3 mt-2"
          onChange={(e) => setFile(e.target.files[0])}
        />

        {/* Job Description */}

        <label className="text-lg font-semibold mt-6 block">
          Job Description
        </label>

        <textarea
          rows="8"
          className="w-full border rounded-lg p-4 mt-2"
          placeholder="Paste the Job Description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />

        {/* Button */}

        <button
          onClick={handleUpload}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg w-full font-semibold transition"
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

      </div>

      {/* Result */}

      {result && (
        <div className="bg-white shadow-lg rounded-xl mt-10 p-8">

          <h2 className="text-3xl font-bold mb-6">
            Analysis Result
          </h2>

          {/* ATS Score */}

          <div className="mb-6">

            <div className="flex justify-between mb-2">
              <span className="font-semibold text-lg">
                ATS Score
              </span>

              <span className="font-bold text-xl">
                {result.ats_score}%
              </span>
            </div>

            <div className="w-full bg-gray-300 rounded-full h-5">

              <div
                className="bg-blue-600 h-5 rounded-full"
                style={{
                  width: `${result.ats_score}%`,
                }}
              ></div>

            </div>

          </div>

          {/* Matching Skills */}

          <div className="mt-8">

            <h3 className="text-2xl font-semibold text-green-600 mb-4">
              ✅ Matching Skills
            </h3>

            <div className="flex flex-wrap gap-3">

              {result.matched_skills?.length > 0 ? (
                result.matched_skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-green-500 text-white px-4 py-2 rounded-full"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p>No matching skills found.</p>
              )}

            </div>

          </div>

          {/* Missing Skills */}

          <div className="mt-10">

            <h3 className="text-2xl font-semibold text-red-600 mb-4">
              ❌ Missing Skills
            </h3>

            <div className="flex flex-wrap gap-3">

              {result.missing_skills?.length > 0 ? (
                result.missing_skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-red-500 text-white px-4 py-2 rounded-full"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p>No missing skills 🎉</p>
              )}

            </div>

          </div>

        </div>
      )}
    </section>
  );
}

export default UploadSection;