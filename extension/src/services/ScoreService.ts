export interface Job {

    title: string;
    company: string;
    experience: string;
    location: string;
    salary: string;
    posted: string;
    skills: string[];
    url: string;
}

export class ScoreService {

    static calculate(job: Job): number {

    let score = 0;

    const text =
        (
            job.title +
            " " +
            job.skills.join(" ")
        ).toLowerCase();

    const add = (keyword: string, points: number) => {

        if (text.includes(keyword.toLowerCase()))
            score += points;

    };

    // Primary Skills
    add(".net", 20);
    add(".net core", 20);
    add("asp.net", 18);
    add("c#", 15);
    add("azure", 20);
    add("microservices", 18);
    add("sql", 12);
    add("web api", 10);

    // Frontend
    add("react", 8);
    add("angular", 8);
    add("blazor", 8);

    // Senior Roles
    add("technical lead", 20);
    add("lead", 15);
    add("architect", 20);
    add("solution architect", 25);

    // Experience
    const exp = parseInt(job.experience);

    if (!isNaN(exp)) {

        if (exp >= 15)
            score += 20;
        else if (exp >= 12)
            score += 15;
        else if (exp >= 10)
            score += 10;

    }

    // Preferred Locations
    const location = job.location.toLowerCase();

    if (
        location.includes("noida") ||
        location.includes("gurgaon") ||
        location.includes("gurugram") ||
        location.includes("delhi")
    ) {

        score += 15;

    }

    if (location.includes("remote")) {

        score += 20;

    }

    return Math.min(score, 100);

}

}