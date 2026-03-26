// apps/web/src/lib/api/ai.ts

export async function analyzeStagnation(data: any) {
    const res = await fetch("http://localhost:8000/ml/stagnation/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  
    return res.json();
  }