const fs = require('fs');
const path = require('path');

function makeQuestion(id, text, answer, contentScore, emotionalScore, paceScore, clarityScore, fluencyScore, fillerWordFeedback) {
  return {
    id,
    questionText: text,
    answer,
    feedback: {
      overallScore: Math.round((contentScore + emotionalScore + paceScore + clarityScore + fluencyScore) / 5),
      contentScore,
      contentFeedback: `Auto-generated content feedback for ${id}`,
      emotionalScore,
      emotionalFeedback: `Auto emotional feedback for ${id}`,
      voiceAnalysis: `Auto voice analysis for ${id}`,
      fillerWordFeedback,
      paceScore,
      clarityScore,
      fluencyScore,
      strengths: [`Answered ${id}`],
      improvements: [`Improve ${id}`],
    }
  }
}

function buildOverallFeedback(questionsWithFeedback) {
  const avgContent = questionsWithFeedback.reduce((s, q) => s + (q.feedback.contentScore || 0), 0) / questionsWithFeedback.length;
  const avgEmotional = questionsWithFeedback.reduce((s, q) => s + (q.feedback.emotionalScore || 0), 0) / questionsWithFeedback.length;
  const avgPace = questionsWithFeedback.reduce((s, q) => s + (q.feedback.paceScore || 0), 0) / questionsWithFeedback.length;
  const avgClarity = questionsWithFeedback.reduce((s, q) => s + (q.feedback.clarityScore || 0), 0) / questionsWithFeedback.length;
  const avgFluency = questionsWithFeedback.reduce((s, q) => s + (q.feedback.fluencyScore || 0), 0) / questionsWithFeedback.length;

  const overallScore = Math.round(avgContent * 0.45 + avgEmotional * 0.2 + avgPace * 0.1 + avgClarity * 0.15 + avgFluency * 0.1);

  // Build a simple filler summary by concatenating per-question filler feedback
  const fillerSummaryLines = questionsWithFeedback.map((q, i) => `Q${i+1}: ${q.feedback.fillerWordFeedback || 'No fillers detected'}`);
  const fillerSummary = `Average fluency score: ${Math.round(avgFluency)}/100. Per-question notes:\n` + fillerSummaryLines.join('\n');

  return {
    overallScore,
    summary: `Auto summary: Average content ${Math.round(avgContent)}/100 over ${questionsWithFeedback.length} questions.`,
    contentAnalysis: `Auto content analysis.`,
    emotionalAnalysis: `Auto emotional analysis.`,
    voiceAnalysis: `Auto voice analysis.`,
    fillerAnalysis: fillerSummary,
    avgFluencyScore: Math.round(avgFluency),
    strengths: ['Completed questions', 'Consistent engagement'],
    improvements: ['Add more specific examples', 'Reduce filler words'],
    recommendations: `Practice with mock interviews and focus on the per-question improvements.`
  }
}

async function main() {
  const questions = [
    makeQuestion('q1', 'Tell me about yourself', 'I am a software engineer with 5 years...', 78, 70, 80, 75, 82, 'Used few fillers: um, like'),
    makeQuestion('q2', 'Explain a challenging bug you fixed', 'I once debugged a race condition...', 85, 75, 78, 80, 88, 'Minimal fillers: uh'),
    makeQuestion('q3', 'How do you handle tight deadlines?', 'I prioritize tasks and communicate...', 72, 68, 70, 72, 65, 'Noticeable fillers: like, you know'),
  ];

  const overallFeedback = buildOverallFeedback(questions);

  const session = {
    id: `session-${Date.now()}`,
    startTime: new Date().toISOString(),
    endTime: new Date().toISOString(),
    jobDomain: 'Software Development',
    questions,
    cloudinaryRecordingId: null,
    recordingUrl: null,
    emotionData: [],
    overallFeedback,
  }

  const outDir = path.join(__dirname, 'output');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const outPath = path.join(outDir, `${session.id}.json`);
  fs.writeFileSync(outPath, JSON.stringify(session, null, 2), 'utf8');

  console.log('Sample session written to', outPath);
  console.log('Overall feedback summary:');
  console.log('Overall Score:', overallFeedback.overallScore);
  console.log('Avg Fluency Score:', overallFeedback.avgFluencyScore);
  console.log('Filler Analysis snippet:\n', overallFeedback.fillerAnalysis.split('\n').slice(0,5).join('\n'));
}

main().catch(err => { console.error(err); process.exit(1); });
