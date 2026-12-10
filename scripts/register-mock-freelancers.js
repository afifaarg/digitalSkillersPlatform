import process from "node:process";

const freelancers = [
	["Amina", "Bennett", "Web Development", "Frontend Developer", ["HTML", "CSS", "JavaScript", "React"], "intermediate", 42, "est", "United States", ["english"]],
	["Lina", "Moreau", "Mobile Development", "Full Stack Developer", ["React Native", "Flutter", "iOS"], "expert", 58, "cet", "France", ["french", "english"]],
	["Sofia", "Patel", "Graphic Design", "Graphic Designer", ["Photoshop", "Illustrator", "Canva", "Branding"], "intermediate", 35, "gmt", "United Kingdom", ["english", "hindi"]],
	["Nora", "Kim", "Digital Marketing", "Digital Marketing Specialist", ["SEO", "Google Analytics", "Facebook Ads", "Email Marketing"], "expert", 50, "pst", "Canada", ["english", "korean"]],
	["Maya", "Garcia", "Content Writing", "Content Writer", ["Blog Writing", "Copywriting", "Proofreading"], "intermediate", 32, "cst", "United States", ["english", "spanish"]],
	["Leila", "Haddad", "Video Editing", "Video Editor", ["Premiere Pro", "After Effects", "DaVinci Resolve"], "expert", 55, "cet", "Morocco", ["arabic", "french", "english"]],
	["Eva", "Schmidt", "Photography", "Photographer", ["Portrait Photography", "Photo Editing", "Lightroom"], "intermediate", 40, "cet", "Germany", ["german", "english"]],
	["Zara", "Khan", "SEO/SEM", "SEO Expert", ["SEO", "Keyword Research", "Google Analytics"], "expert", 48, "ist", "India", ["english", "hindi"]],
	["Clara", "Dubois", "Social Media Management", "Social Media Manager", ["Social Media Strategy", "Content Planning", "Community Management"], "intermediate", 38, "cet", "France", ["french", "english"]],
	["Layla", "Wilson", "Data Entry", "Data Analyst", ["Data Entry", "Spreadsheets", "Data Cleaning"], "entry-level", 24, "est", "United States", ["english"]],
	["Amara", "Okafor", "Virtual Assistance", "Virtual Assistant", ["Communication", "Time Management", "Problem Solving"], "intermediate", 28, "gmt", "United Kingdom", ["english"]],
	["Elena", "Rossi", "Translation", "Technical Writer", ["English to Italian Translation", "Proofreading", "Editing"], "expert", 44, "cet", "Italy", ["italian", "english"]],
	["Mei", "Chen", "Audio Production", "Audio Engineer", ["Audio Editing", "Sound Design", "Mixing"], "expert", 52, "cst-china", "China", ["mandarin", "english"]],
	["Isabella", "Reed", "Game Development", "Frontend Developer", ["JavaScript", "Unity", "Game Design"], "intermediate", 46, "est", "Canada", ["english"]],
	["Yasmin", "Ali", "3D Modeling", "Motion Graphics Designer", ["Blender", "3D Modeling", "Animation"], "expert", 57, "ist", "India", ["english", "arabic"]],
	["Hana", "Sato", "Illustration", "Graphic Designer", ["Illustration", "Photoshop", "Typography"], "intermediate", 36, "jst", "Japan", ["japanese", "english"]],
	["Olivia", "Turner", "UX/UI Design", "UI/UX Designer", ["Figma", "User Research", "Prototyping"], "expert", 60, "pst", "United States", ["english"]],
	["Fatima", "Rahman", "Project Management", "Project Manager", ["Project Planning", "Agile", "Communication"], "veteran", 65, "gmt", "United Kingdom", ["english", "arabic"]],
	["Camila", "Silva", "Business Consulting", "Project Manager", ["Business Analysis", "Strategy", "Process Improvement"], "expert", 62, "est", "Brazil", ["portuguese", "english"]],
	["Grace", "Morgan", "Accounting", "Data Analyst", ["Bookkeeping", "Financial Reporting", "Spreadsheets"], "intermediate", 40, "est", "Canada", ["english", "french"]],
	["Noor", "Ahmed", "Legal Services", "Technical Writer", ["Legal Research", "Contract Review", "Writing"], "expert", 68, "cet", "Morocco", ["arabic", "french"]],
	["Priya", "Shah", "Web Development", "Backend Developer", ["Python", "Django", "Node.js"], "expert", 64, "ist", "India", ["english", "hindi"]],
	["Alice", "Johnson", "Mobile Development", "Frontend Developer", ["Android", "Kotlin", "Java"], "intermediate", 45, "cst", "United States", ["english"]],
	["Mariam", "Youssef", "Graphic Design", "Motion Graphics Designer", ["Illustrator", "InDesign", "Logo Design"], "entry-level", 29, "cet", "France", ["french", "arabic"]],
	["Chloe", "Martin", "Digital Marketing", "Copywriter", ["Content Marketing", "Google Ads", "Email Marketing"], "intermediate", 39, "gmt", "United Kingdom", ["english", "french"]],
	["Dina", "Salem", "Content Writing", "Technical Writer", ["Technical Writing", "Editing", "Proofreading"], "expert", 47, "cet", "Morocco", ["arabic", "french", "english"]],
	["Rina", "Tanaka", "Video Editing", "Video Editor", ["Final Cut Pro", "Color Grading", "Motion Graphics"], "intermediate", 43, "jst", "Japan", ["japanese", "english"]],
	["Sana", "Qureshi", "UX/UI Design", "UI/UX Designer", ["Figma", "Prototyping", "User Research"], "expert", 59, "ist", "India", ["english", "hindi"]],
	["Emma", "Brown", "Virtual Assistance", "Virtual Assistant", ["Communication", "Time Management", "Teamwork"], "entry-level", 22, "aest", "Australia", ["english"]],
	["Lucia", "Costa", "Social Media Management", "Social Media Manager", ["Social Media Strategy", "Content Planning", "Canva"], "intermediate", 37, "gmt", "Brazil", ["portuguese", "english"]],
];

const apiRoot = (process.env.API_ROOT_URL || "http://127.0.0.1:8000/api/").replace(/\/+$/, "");
const registrationUrl = `${apiRoot}/freelancers/register/`;
const password = process.env.MOCK_FREELANCER_PASSWORD;
const isDryRun = process.argv.includes("--dry-run");
const limitArgument = process.argv.find((argument) => argument.startsWith("--limit="));
const limit = limitArgument ? Number(limitArgument.slice("--limit=".length)) : freelancers.length;

if (!Number.isInteger(limit) || limit < 1) {
	throw new Error("--limit must be a positive integer.");
}

if (!password && !isDryRun) {
	throw new Error("Set MOCK_FREELANCER_PASSWORD before running this script.");
}

const selectedFreelancers = freelancers.slice(0, limit);
const makePayload = ([firstName, lastName, jobCategory, jobTitle, skills, experienceLevel, hourlyRate, timezone, location, languages], index) => {
	const uniqueId = String(index + 1).padStart(3, "0");
	const username = `${firstName}.${lastName}${uniqueId}`.toLowerCase();

	return {
		first_name: firstName,
		last_name: lastName,
		email: `mock.freelancer.${uniqueId}@example.com`,
		phone: `+1-202-555-${String(100 + index).padStart(4, "0")}`,
		location,
		gender: "",
		jobTitle,
		jobCategory,
		skills,
		summary: `${jobTitle} offering reliable freelance support in ${jobCategory}.`,
		experienceLevel,
		education: [],
		certifications: [],
		workExperience: [],
		hourlyRate: String(hourlyRate),
		timezone,
		languages,
		references: [],
		portfolioFiles: [],
		portfolioLinks: [],
		username,
		password: password || "",
		confirmPassword: password || "",
		terms: true,
		dataUsage: true,
	};
};

if (isDryRun) {
	console.log(`Dry run: ${selectedFreelancers.length} profiles would be posted to ${registrationUrl}`);
	selectedFreelancers.forEach((freelancer, index) => {
		const payload = makePayload(freelancer, index);
		console.log(`${payload.username} | ${payload.jobCategory} | ${payload.email}`);
	});
	process.exit(0);
}

let succeeded = 0;
let failed = 0;

for (const [index, freelancer] of selectedFreelancers.entries()) {
	const payload = makePayload(freelancer, index);

	try {
		const response = await fetch(registrationUrl, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		});
		const responseBody = await response.text();

		if (!response.ok) {
			failed += 1;
			console.error(`FAILED ${payload.username}: HTTP ${response.status} ${responseBody}`);
			continue;
		}

		succeeded += 1;
		console.log(`Registered ${payload.username} (${payload.jobCategory})`);
	} catch (error) {
		failed += 1;
		console.error(`FAILED ${payload.username}: ${error.message}`);
	}
}

console.log(`Finished: ${succeeded} registered, ${failed} failed.`);

if (failed > 0) {
	process.exitCode = 1;
}
