// ─────────────────────────────────────────────────────────────
// ADVANCED AI SYMPTOM ANALYZER
// ─────────────────────────────────────────────────────────────

function computeResult(symText, tags, sev, dur, age, exist){

  const combined =
    (
      symText + " " +
      tags.join(" ") + " " +
      (exist || "")
    ).toLowerCase();

  // Emergency keywords
  const emergencyKeywords = [
    "chest pain",
    "heart attack",
    "difficulty breathing",
    "breathlessness",
    "unconscious",
    "blood vomiting",
    "severe bleeding",
    "stroke",
    "seizure"
  ];

  let emergencyDetected = false;

  emergencyKeywords.forEach(word=>{
    if(combined.includes(word)){
      emergencyDetected = true;
    }
  });

  // SCORE CONDITIONS
  let scored = KB.map(disease => {

    let score = 0;

    disease.kw.forEach(keyword => {

      if(combined.includes(keyword)){

        // Multi-word symptoms stronger
        if(keyword.split(" ").length > 1){
          score += 6;
        }else{
          score += 3;
        }

      }

    });

    // Severity boost
    if(sev === "severe"){
      score += 10;
    }

    if(sev === "moderate"){
      score += 5;
    }

    // Duration boost
    if(dur === "More than 2 weeks"){
      score += 4;
    }

    // Age-based risk
    if(age >= 60 && disease.urgency === "high"){
      score += 5;
    }

    // Existing condition matching
    if(exist){

      const ex = exist.toLowerCase();

      if(
        ex.includes("diabetes") &&
        disease.name.includes("Diabetes")
      ){
        score += 10;
      }

      if(
        ex.includes("asthma") &&
        disease.name.includes("Asthma")
      ){
        score += 10;
      }

      if(
        ex.includes("hypertension") &&
        disease.name.includes("Blood Pressure")
      ){
        score += 10;
      }

    }

    return {
      d: disease,
      score: score
    };

  });

  // Sort highest score first
  scored.sort((a,b)=>b.score-a.score);

  // Remove zero score diseases
  scored = scored.filter(x=>x.score > 0);

  if(scored.length === 0){
    return null;
  }

  // Top 3 conditions
  const top3 = scored.slice(0,3);

  // Confidence %
  const maxScore = top3[0].score;

  top3.forEach((x,index)=>{

    x.percent = Math.min(
      99,
      Math.max(
        20,
        Math.round((x.score/maxScore)*100)
      )
    );

    x.level =
      index === 0
      ? "High"
      : index === 1
      ? "Medium"
      : "Low";

  });

  // Final urgency
  let urgency = "low";

  if(
    emergencyDetected ||
    sev === "severe" ||
    top3[0].d.urgency === "high"
  ){
    urgency = "high";
  }
  else if(
    sev === "moderate" ||
    top3[0].d.urgency === "medium"
  ){
    urgency = "medium";
  }

  // Build overview
  const overview =
    `Based on your symptoms, the most likely condition is ${top3[0].d.name}. ` +
    `${top3[0].d.desc} ` +
    `Other possible conditions include ${top3[1]?.d.name || "N/A"} and ${top3[2]?.d.name || "N/A"}. ` +
    `This result is AI-generated and should not replace professional medical advice.`;

  // Specialists
  let specialists = [];

  top3.forEach(item=>{
    item.d.specs.forEach(sp=>{
      if(!specialists.includes(sp)){
        specialists.push(sp);
      }
    });
  });

  // Emergency Message
  let emergencyMessage = "";

  if(emergencyDetected){

    emergencyMessage =
      "Emergency warning signs detected. Please seek immediate medical attention or visit the nearest hospital immediately.";

  }

  return {

    urgency: urgency,
    overview: overview,
    top3: top3,
    advice: top3[0].d.advice,
    specs: specialists,
    emergency: emergencyMessage

  };

}