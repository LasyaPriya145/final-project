import React, { useState } from "react";

const Prediction = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    const img = e.target.files[0];
    if (img) {
      setFile(img);
      setPreview(URL.createObjectURL(img));
      setResult(null);
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      alert("Please upload MRI image");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      // Expected backend response:
      // { result: "Tumor", type: "Glioma", confidence: 95.6 }

      setResult(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      alert("Server error. Make sure backend is running.");
      setLoading(false);
    }
  };

  return (
    <div className="prediction-page">

      <div className="prediction-card">

        <h2>🧠 MRI Tumor Analysis</h2>
        <p className="tagline">
          Upload an MRI scan to detect tumor type and confidence level
        </p>

        {/* Upload */}
        <label className="upload-box">
          <input type="file" onChange={handleFileChange} hidden />
          <span>📤 Click to Upload MRI Image</span>
        </label>

        {/* Preview */}
        {preview && (
          <div className="image-preview">
            <img src={preview} alt="MRI Preview" />
          </div>
        )}

        {/* Button */}
        <button className="analyze-btn" onClick={handleSubmit}>
          {loading ? "Analyzing..." : "🔍 Analyze Scan"}
        </button>

        {/* Result */}
        {result && (
          <div className="result-card">
            {result.result === "No Tumor" ? (
              <>
                <h3 className="safe">✅ No Tumor Detected</h3>
                <p>Confidence: {result.confidence}%</p>
              </>
            ) : (
              <>
                <h3 className="danger">⚠ Tumor Detected</h3>
                <p><strong>Type:</strong> {result.type}</p>
                <p><strong>Confidence:</strong> {result.confidence}%</p>
              </>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default Prediction;