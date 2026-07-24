import Navbar from "../components/home/Navbar";
import Hero from "@/components/home/Hero";
import FeatureCard from "@/components/home/FeatureCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
       <Hero />

      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-20 md:grid-cols-3">
        <FeatureCard
          title="Candidate Search"
          description="Search and rank candidates using AI."
        />

        <FeatureCard
          title="Interview Questions"
          description="Generate role-specific interview questions."
        />

        <FeatureCard
          title="AI Recommendations"
          description="Receive hiring suggestions with clear reasoning."
        />
      </section> 
    </main>
  );
}
// import { supabase } from "@/lib/supabase";

// export default async function Home() {
//   const { data, error } = await supabase
//     .from("candidates")
//     .select("*");

//   console.log(data);

//   return (
//     <div className="p-10">
//       <h1>Supabase Test</h1>

//       <pre>{JSON.stringify(data, null, 2)}</pre>

//       {error && <p>{error.message}</p>}
//     </div>
//   );
// }