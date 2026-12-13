
import { useEffect, useState } from "react";
import API from "./services/api";

function AppDashboard({ activePage }) {
  const [documents, setDocuments] = useState([]);
  const [studentName, setStudentName] = useState("");
  const [documentName, setDocumentName] = useState("");
  const [documentType, setDocumentType] = useState("Certificate");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // Dashboard Statistics
  const totalDocuments = documents.length;
  const pendingDocuments = documents.filter(
    (doc) => doc.status === "Pending"
  ).length;
  const approvedDocuments = documents.filter(
    (doc) => doc.status === "Approved"
  ).length;
  const rejectedDocuments = documents.filter(
    (doc) => doc.status === "Rejected"
  ).length;

  // Fetch Documents
  const fetchDocuments = async () => {
    try {
      const response = await API.get("/documents");
      setDocuments(response.data);
    } catch (error) {
      console.error("Fetch error:", error);
      setMessage("Unable to load documents.");
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // Upload Document
  const handleFileUpload = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!studentName.trim() || !documentName.trim()) {
      setMessage("Please enter student and document names.");
      return;
    }

    if (!selectedFile) {
      setMessage("Please select a document file.");
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setMessage("Only JPG, PNG, PDF, DOC and DOCX files are allowed.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setMessage("File size must be below 5 MB.");
      return;
    }

    const formData = new FormData();
    formData.append("studentName", studentName.trim());
    formData.append("documentName", documentName.trim());
    formData.append("documentType", documentType);
    formData.append("description", description.trim());
    formData.append("documentFile", selectedFile);

    try {
      setLoading(true);

      await API.post("/documents/upload", formData);

      setMessage("Document uploaded successfully!");
      setStudentName("");
      setDocumentName("");
      setDocumentType("Certificate");
      setDescription("");
      setSelectedFile(null);
      e.target.reset();

      await fetchDocuments();
    } catch (error) {
      console.error("Upload error:", error);
      setMessage(
        error.response?.data?.message || "Document upload failed."
      );
    } finally {
      setLoading(false);
    }
  };

  // View Uploaded Document
  const handleViewFile = async (id) => {
    try {
      const response = await API.get(`/documents/file/${id}`, {
        responseType: "blob"
      });

      const fileURL = URL.createObjectURL(response.data);
      window.open(fileURL, "_blank");

      setTimeout(() => URL.revokeObjectURL(fileURL), 60000);
    } catch (error) {
      console.error("View error:", error);
      setMessage("Unable to view document.");
    }
  };

  // Download Uploaded Document
  const handleDownload = async (id, filename) => {
    try {
      const response = await API.get(`/documents/download/${id}`, {
        responseType: "blob"
      });

      const fileURL = URL.createObjectURL(response.data);
      const link = document.createElement("a");

      link.href = fileURL;
      link.download = filename || "document";
      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(fileURL);
    } catch (error) {
      console.error("Download error:", error);
      setMessage("Unable to download document.");
    }
  };

  // Approve or Reject Document
  const handleStatusUpdate = async (id, status) => {
    try {
      await API.patch(`/documents/${id}`, { status });
      setMessage(`Document ${status} successfully!`);
      await fetchDocuments();
    } catch (error) {
      console.error("Status update error:", error);
      setMessage("Failed to update document status.");
    }
  };

  // Delete Document
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/documents/${id}`);
      setMessage("Document deleted successfully!");
      await fetchDocuments();
    } catch (error) {
      console.error("Delete error:", error);
      setMessage("Failed to delete document.");
    }
  };

  // Search and Filters
  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = (doc.studentName || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || doc.status === filterStatus;

    let matchesSidebar = true;

    if (activePage === "Pending Documents") {
      matchesSidebar = doc.status === "Pending";
    } else if (activePage === "Approved Documents") {
      matchesSidebar = doc.status === "Approved";
    } else if (activePage === "Rejected Documents") {
      matchesSidebar = doc.status === "Rejected";
    }

    return matchesSearch && matchesStatus && matchesSidebar;
  });

  return (
    <div className="dashboard">
      <h2>Document Dashboard</h2>

      {/* Dashboard Statistics */}
      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Documents</h3>
          <p>{totalDocuments}</p>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <p>{pendingDocuments}</p>
        </div>

        <div className="stat-card">
          <h3>Approved</h3>
          <p>{approvedDocuments}</p>
        </div>

        <div className="stat-card">
          <h3>Rejected</h3>
          <p>{rejectedDocuments}</p>
        </div>
      </div>

      {/* Upload Document Form */}
      <h3>Add New Document</h3>

      <form onSubmit={handleFileUpload}>
        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          maxLength={100}
          onChange={(e) => setStudentName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Document Name"
          value={documentName}
          maxLength={100}
          onChange={(e) => setDocumentName(e.target.value)}
          required
        />

        <select
          value={documentType}
          onChange={(e) => setDocumentType(e.target.value)}
        >
          <option value="Certificate">Certificate</option>
          <option value="Aadhar">Aadhar</option>
          <option value="PAN">PAN</option>
          <option value="Marks Memo">Marks Memo</option>
          <option value="Other">Other</option>
        </select>

        <textarea
          placeholder="Description"
          value={description}
          maxLength={500}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Select Document File</label>

        <input
          type="file"
          accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
          onChange={(e) =>
            setSelectedFile(e.target.files[0] || null)
          }
          required
        />

        {selectedFile && (
          <p>Selected file: {selectedFile.name}</p>
        )}

        <p>Allowed: JPG, PNG, PDF, DOC, DOCX (Maximum 5 MB)</p>

        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Upload Document"}
        </button>
      </form>

      {message && <p>{message}</p>}

      {/* Documents List */}
      <h3>
        {activePage === "Dashboard" ? "Documents List" : activePage}
      </h3>

      <input
        type="text"
        placeholder="Search by student name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="All">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Approved">Approved</option>
        <option value="Rejected">Rejected</option>
      </select>

      {/* Documents Table */}
      {filteredDocuments.length === 0 ? (
        <p>No documents found.</p>
      ) : (
        <div className="table-container">
          <table className="documents-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Document Name</th>
                <th>Type</th>
                <th>File</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDocuments.map((doc) => (
                <tr key={doc._id}>
                  <td>{doc.studentName}</td>
                  <td>{doc.documentName}</td>
                  <td>{doc.documentType}</td>

                  <td>
                    {doc.file?.originalName ? (
                      <>
                        <p>{doc.file.originalName}</p>

                        <button
                          type="button"
                          onClick={() => handleViewFile(doc._id)}
                          disabled={
                            ![
                              "image/jpeg",
                              "image/png",
                              "application/pdf"
                            ].includes(doc.file.mimetype)
                          }
                        >
                          View
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDownload(
                              doc._id,
                              doc.file.originalName
                            )
                          }
                        >
                          Download
                        </button>
                      </>
                    ) : (
                      "No file"
                    )}
                  </td>

                  <td>
                    <span className={`status ${doc.status?.toLowerCase()}`}>
                      {doc.status}
                    </span>
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        handleStatusUpdate(doc._id, "Approved")
                      }
                      disabled={doc.status === "Approved"}
                    >
                      Approve
                    </button>

                    <button
                      onClick={() =>
                        handleStatusUpdate(doc._id, "Rejected")
                      }
                      disabled={doc.status === "Rejected"}
                    >
                      Reject
                    </button>

                    <button onClick={() => handleDelete(doc._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AppDashboard;
