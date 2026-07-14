
import { Job } from "../models/Job";

export class ScoreService {
  score(job: Job, keywords: string[]): number {
    const haystack = (job.title + " " + job.skills.join(" ")).toLowerCase();
    let score = 0;
    for (const k of keywords) {
      if (haystack.includes(k.toLowerCase())) score += 15;
    }
    return Math.min(score, 100);
  }
}
