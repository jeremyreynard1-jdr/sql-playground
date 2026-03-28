const WEBHOOK_URL = process.env.NEXT_PUBLIC_SURVEY_WEBHOOK_URL;

interface SurveyPayload {
  timestamp: string;
  sessionId: string;
  datasetId: string;
  surveyMode: 'pre' | 'post';
  comfort: number;
}

export function submitSurveyData(payload: Omit<SurveyPayload, 'timestamp'>) {
  if (!WEBHOOK_URL) return;

  const data: SurveyPayload = {
    ...payload,
    timestamp: new Date().toISOString(),
  };

  // Fire-and-forget — don't block UI
  fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    mode: 'no-cors',
  }).catch(() => {
    // Silently ignore errors — analytics should never break the app
  });
}