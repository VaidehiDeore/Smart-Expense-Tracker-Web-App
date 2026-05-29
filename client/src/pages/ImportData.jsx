import { useState } from "react";
import API from "../services/api";
import { FileUp, ImageUp } from "lucide-react";

export default function ImportData() {
  const [csvFile, setCsvFile] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [message, setMessage] = useState("");
  const [ocrResult, setOcrResult] = useState(null);

  const uploadCSV = async () => {
    if (!csvFile) return alert("Select CSV file first");

    const formData = new FormData();
    formData.append("file", csvFile);

    const { data } = await API.post("/import/csv", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setMessage(data.message);
  };

  const uploadReceipt = async () => {
    if (!receipt) return alert("Select receipt image first");

    const formData = new FormData();
    formData.append("image", receipt);

    const { data } = await API.post("/import/ocr", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setOcrResult(data);
  };

  return (
    <div className="page">
      <div className="page-title">
        <div>
          <h2>Import Data</h2>
          <p>Upload CSV transactions or test receipt OCR stub.</p>
        </div>
      </div>

      <div className="import-grid">
        <div className="upload-card">
          <FileUp size={36} />
          <h3>CSV Import</h3>
          <p>Upload bank-style CSV file with title, amount, type, date.</p>

          <input type="file" accept=".csv" onChange={(e) => setCsvFile(e.target.files[0])} />
          <button onClick={uploadCSV}>Upload CSV</button>

          {message && <p className="success-text">{message}</p>}
        </div>

        <div className="upload-card">
          <ImageUp size={36} />
          <h3>Receipt OCR Stub</h3>
          <p>Upload receipt image and get mock extracted expense data.</p>

          <input type="file" accept="image/*" onChange={(e) => setReceipt(e.target.files[0])} />
          <button onClick={uploadReceipt}>Process Receipt</button>

          {ocrResult && (
            <div className="ocr-box">
              <h4>Extracted Text</h4>
              {ocrResult.extractedText.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
              <strong>Suggested: ₹{ocrResult.suggestion.amount} - {ocrResult.suggestion.category}</strong>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}