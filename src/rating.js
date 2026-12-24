// Thresholds from daredevil587/nexacloud-grc-project/risk_scorer.py.
export function rating(score) {
  if (score >= 20) return 'Critical';
  if (score >= 10) return 'High';
  if (score >= 6) return 'Medium';
  return 'Low';
}