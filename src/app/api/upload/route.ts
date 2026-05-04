import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("resume") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Simulate extensive AI parsing delay
    await new Promise((res) => setTimeout(res, 3000));

    // Generate mock detailed results
    const score = Math.floor(Math.random() * 15) + 85; // 85-99
    
    const mockResults = {
      score,
      candidateName: file.name.split('.')[0] || "Unknown Candidate",
      estimatedSalary: "$120k - $150k",
      suggestedRole: "Senior Tech Lead",
      skills: ["React", "TypeScript", "Node.js", "System Design", "Agile", "GraphQL", "AWS"],
      strengths: [
        "Exceptional architectural planning capabilities",
        "Deep understanding of modern React patterns",
        "Strong leadership track record"
      ],
      weaknesses: [
        "Limited exposure to low-level systems programming",
        "Prefers remote-only work"
      ],
      experience: [
        "Led frontend team of 8 engineers at a Fortune 500",
        "Improved core application performance by 45%",
        "Architected scalable micro-frontend infrastructure",
      ],
      culturalFit: 94
    };

    return NextResponse.json(mockResults);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
