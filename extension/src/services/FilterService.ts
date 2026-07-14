import { Job } from "../models/Job";

export interface FilterSettings {
  keywords:string[];
  locations:string[];
  minimumExperience:number;
  maxJobAgeDays:number;
}

export class FilterService {

  filter(jobs:Job[], settings:FilterSettings):Job[] {
    return jobs.filter(job => {
      const text = (job.title + " " + job.skills.join(" ")).toLowerCase();

      const keywordMatch = settings.keywords.some(k =>
        text.includes(k.toLowerCase()));

      const locationMatch = settings.locations.some(l =>
        job.location.toLowerCase().includes(l.toLowerCase()));

      return keywordMatch && locationMatch;
    });
  }
}
