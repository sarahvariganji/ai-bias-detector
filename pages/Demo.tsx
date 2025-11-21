import React from "react";
import BiasAnalyzer from "../components/BiasAnalyzer";

const Demo: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">
        AI Bias Detection Demo
      </h1>

      <p className="text-center text-slate-600 mb-6">
        Enter any text and our Gemini-powered engine will detect bias in real-time.
      </p>

      <BiasAnalyzer />
    </div>
  );
};

export default Demo;
