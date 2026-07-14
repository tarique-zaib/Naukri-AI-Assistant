
type Job={title:string;company:string;location:string;experience:string;skills:string[];score:number;url:string};

let jobs:Job[]=[];

const container=document.getElementById("jobs")!;
const search=document.getElementById("search") as HTMLInputElement;

function render(list:Job[]){
 container.innerHTML="";
 for(const j of list){
   const card=document.createElement("div");
   card.className="job-card";
   card.innerHTML=`<div class="score">${j.score}%</div>
   <h3>${j.title}</h3>
   <div>${j.company}</div>
   <div>${j.location} • ${j.experience}</div>
   <div class="skills">${j.skills.slice(0,5).map(s=>`<span>${s}</span>`).join("")}</div>
   <p><button data-url="${j.url}">Open Job</button></p>`;
   card.querySelector("button")!.addEventListener("click",()=>chrome.tabs.create({url:j.url}));
   container.appendChild(card);
 }
}

search.addEventListener("input",()=>{
 const q=search.value.toLowerCase();
 render(jobs.filter(j=>(j.title+" "+j.company+" "+j.skills.join(" ")).toLowerCase().includes(q)));
});

// TODO: populate 'jobs' from content script and ScoreService, then call render(jobs).
