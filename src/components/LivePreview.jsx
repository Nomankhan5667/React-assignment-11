import React from "react";

const LivePreview = ({ formData }) => {
  return (
    <div className="flex-1 bg-purple-600 p-8 text-white">
      <h2 className="text-2xl font-bold mb-6"> Live Preview</h2>

      <div className="space-y-4">
        <p>
          <strong>Name:</strong> {formData?.fullName || "Not entered"}
        </p>

        <p>
          <strong>Email:</strong> {formData?.email || "Not entered"}
        </p>
      </div>
    </div>
  );
};

export default LivePreview;
