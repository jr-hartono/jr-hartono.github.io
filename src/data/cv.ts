export interface CvEntry {
	title: string;
	org: string;
	dates: string;
}

export const education: CvEntry[] = [
	{
		title: 'M.Sc. Automation Engineering',
		org: 'RWTH Aachen University',
		dates: '2023 – 2026',
	},
	{
		title: 'B.Eng. Mechanical Engineering',
		org: 'FH Aachen University of Applied Sciences',
		dates: '2019 – 2023',
	},
];

export const experience: CvEntry[] = [
	{
		title: "Master's Thesis Student",
		org: 'Laboratory for Machine Tools (WZL), RWTH Aachen',
		dates: 'Apr 2026 – Oct 2026',
	},
	{
		title: 'Student Research Assistant',
		org: 'Laboratory for Machine Tools (WZL), RWTH Aachen',
		dates: 'Apr 2024 – Mar 2026',
	},
	{
		title: 'Student Research Assistant',
		org: 'Institute NOWUM-Energy, FH Aachen',
		dates: 'Apr 2023 – Feb 2024',
	},
];
