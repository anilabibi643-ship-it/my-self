"use client";

import React from "react";

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-indigo-50 via-white to-indigo-50 flex items-center justify-center py-12 px-6">
      <section className="max-w-5xl w-full bg-white border border-gray-200 shadow-xl rounded-2xl p-10">
        {/* Header section: Image left, Name right */}
        <div className="flex items-center gap-8 border-b border-gray-200 pb-8">
          <img
            src="/profile.jpg"
            alt="Anila Arif — profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-indigo-200 shadow-md"
          />
          <div>
            <h1 className="text-4xl font-bold text-gray-800 tracking-tight">anilaarif</h1>
            <p className="text-lg text-indigo-600 font-medium mt-1">Generative AI Engineer</p>
          </div>
        </div>

        {/* Bio section */}
        <div className="mt-10 space-y-6 text-gray-700 leading-relaxed">
          <p>👋 Hello! I am Anila — a Generative AI Engineer with a passion for developing innovative and user-friendly AI web applications, chatbots, AI agents and GPTs. With 3+ years of experience in the industry, I have honed my skills in JavaScript, Python, FastAPI, Node.js, React, Next.js and LLM fine-tuning.</p>

          <p>I have a strong understanding of the AI software development life cycle and have worked on projects ranging from simple AI websites to complex AI web applications. I am always striving to stay up-to-date with the latest technologies and industry trends, and I am dedicated to delivering high-quality solutions to my clients.</p>

          <p>Apart from my technical skills, I am a team player who values communication and collaboration. I believe that working together with my clients and colleagues leads to the best results, and I am always open to feedback and suggestions.</p>
        </div>

        {/* Skills section */}
        <div className="mt-10 flex flex-wrap gap-3">
          {[
            "JavaScript",
            "Node.js",
            "React",
            "Next.js",
          ].map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-full bg-indigo-100 text-indigo-800 text-sm font-semibold shadow-sm hover:bg-indigo-200 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}