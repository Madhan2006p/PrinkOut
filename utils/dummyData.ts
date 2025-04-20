export const data = [
	{
		name: "Mathematics",
		image: require("../assets/images/Math-icon.png"),
		id: "1",
		entity: "Subject",
		Chapters: [
			{
				name: "Algebra",
				id: "101",
				entity: "Chapter",
				description:
					"Learn the fundamentals of algebra, from linear equations to quadratic equations.",
				Topics: [
					{
						name: "Linear Equations",
						description: "Understanding linear equations.",
						id: "201",
						entity: "Topic",
						SubTopics: [
							{
								name: "Solving One-step Equations",
								description:
									"Learn the basics of solving equations.",
								id: "301",
								entity: "SubTopic",
								Resources: {
									type: "Video",
									description:
										"Step-by-step guide to solving one-step equations.",
									source: require("../assets/videos/Exercise 1-video.mp4"),
								},
							},
							{
								name: "Two-step Equations",
								description: "Solve equations in two steps.",
								id: "302",
								entity: "SubTopic",
								Resources: {
									type: "Article",
									description:
										"An article on two-step equations.",
									source: require("../assets/videos/Exercise 2-video.mp4"),
								},
							},
							{
								name: "Multi-step Equations",
								description:
									"Master solving multi-step equations.",
								id: "303",
								entity: "SubTopic",
								Resources: {
									type: "Worksheet",
									description:
										"Practice problems for multi-step equations.",
									source: require("../assets/videos/Exercise 3-video.mp4"),
								},
							},
						],
					},
				],
			},
			{
				name: "Geometry",
				id: "102",
				entity: "Chapter",
				description:
					"Explore geometric principles including triangles and theorems.",
				Topics: [
					{
						name: "Triangles",
						description:
							"Understanding different types of triangles.",
						id: "203",
						entity: "Topic",
						SubTopics: [
							{
								name: "Right Triangles",
								description:
									"Study the properties of right triangles.",
								id: "306",
								entity: "SubTopic",
								Resources: [
									{
										type: "Interactive Tool",
										description:
											"Visualize right triangles interactively.",
										source: "https://example.com/tool/right-triangles",
									},
								],
							},
							{
								name: "Triangle Inequality Theorem",
								description:
									"Explore the triangle inequality theorem.",
								id: "307",
								entity: "SubTopic",
								Resources: [
									{
										type: "Video",
										description:
											"Learn about the triangle inequality theorem.",
										source: "https://example.com/video/triangle-theorem",
									},
								],
							},
						],
					},
				],
			},
		],
	},
	{
		name: "Science",
		image: require("../assets/images/science-icon.png"),
		id: "2",
		entity: "Subject",
		Chapters: [
			{
				name: "Physics",
				id: "103",
				entity: "Chapter",
				description:
					"Delve into the laws of physics and the study of motion.",
				Topics: [
					{
						name: "Motion",
						description: "Study of motion and kinematics.",
						id: "205",
						entity: "Topic",
						SubTopics: [
							{
								name: "Velocity and Speed",
								description:
									"Difference between velocity and speed.",
								id: "308",
								entity: "SubTopic",
								Resources: [],
							},
							{
								name: "Acceleration",
								description:
									"Understanding acceleration in physics.",
								id: "309",
								entity: "SubTopic",
								Resources: [],
							},
						],
					},
				],
			},
		],
	},
	{
		name: "History",
		image: require("../assets/images/history-icon.png"),
		id: "3",
		entity: "Subject",
		Chapters: [
			{
				name: "World War II",
				id: "301",
				entity: "Chapter",
				description:
					"Learn about the causes and major battles of World War II.",
				Topics: [
					{
						name: "Causes of WWII",
						description:
							"Understand the root causes of World War II.",
						id: "401",
						entity: "Topic",
						SubTopics: [],
					},
					{
						name: "Major Battles",
						description: "Learn about key battles in WWII.",
						id: "402",
						entity: "Topic",
						SubTopics: [],
					},
				],
			},
		],
	},
	{
		name: "English",
		image: require("../assets/images/english-icon.png"),
		id: "5",
		entity: "Subject",
		Chapters: [
			{
				name: "Grammar",
				id: "501",
				entity: "Chapter",
				description:
					"Study the fundamental rules of grammar and language.",
				Topics: [
					{
						name: "Parts of Speech",
						description: "Learn about different parts of speech.",
						id: "601",
						entity: "Topic",
						SubTopics: [],
					},
				],
			},
		],
	},
];
