import {
  Mail,
  Briefcase,
  
  Sparkles,
} from "lucide-react";

type Props = {
  name: string;
  experience: string;
  skills: string[];
  summary: string;
  email?: string;
};

export default function CandidateCard({
  name,
  experience,
  skills,
  summary,
  email,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-lg transition hover:border-cyan-500 hover:shadow-cyan-500/20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">
            {name}
          </h2>

          <div className="mt-2 flex items-center gap-2 text-green-400">
            <Sparkles size={16} />
            <span className="text-sm font-semibold">
              Best Match
            </span>
          </div>
        </div>

        <div className="rounded-full bg-cyan-500 px-3 py-2 text-sm font-bold text-black">
          95% Match
        </div>
      </div>

      {email && (
        <div className="mt-5 flex items-center gap-2 text-slate-300">
          <Mail size={16} />
          {email}
        </div>
      )}

      <div className="mt-4 flex items-center gap-2 text-slate-300">
        <Briefcase size={16} />
        <span>{experience}</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-300"
          >
            {skill}
          </span>
        ))}
      </div>

      <p className="mt-5 text-sm leading-6 text-slate-400">
        {summary}
      </p>

      {/* <div className="mt-6 flex gap-3">
        <button className="rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-black hover:bg-cyan-400">
          View Profile
        </button>

        <button className="rounded-xl border border-slate-600 px-4 py-2 hover:bg-slate-800">
          Generate Questions
        </button>
      </div> */}
    </div>
  );
}