const COURSE_LIBRARY = {
  Python: [
    { title: "Python for Everybody", provider: "Coursera", url: "https://www.coursera.org/specializations/python", duration: "8 weeks", isFree: false, rating: 4.8 },
    { title: "freeCodeCamp Python Course", provider: "YouTube", url: "https://www.youtube.com/watch?v=rfscVS0vtbw", duration: "4 hours", isFree: true, rating: 4.7 }
  ],
  React: [
    { title: "React Official Learn Guide", provider: "React Docs", url: "https://react.dev/learn", duration: "Self-paced", isFree: true, rating: 4.9 },
    { title: "Meta Front-End Developer", provider: "Coursera", url: "https://www.coursera.org/professional-certificates/meta-front-end-developer", duration: "7 months", isFree: false, rating: 4.7 }
  ],
  SQL: [
    { title: "SQLBolt Interactive Lessons", provider: "SQLBolt", url: "https://sqlbolt.com/", duration: "1 week", isFree: true, rating: 4.6 },
    { title: "Databases and SQL for Data Science", provider: "Coursera", url: "https://www.coursera.org/learn/sql-data-science", duration: "4 weeks", isFree: false, rating: 4.6 }
  ],
  Docker: [
    { title: "Docker Curriculum", provider: "Docker", url: "https://docker-curriculum.com/", duration: "1 week", isFree: true, rating: 4.6 }
  ]
};

const DEFAULT_COURSES = [
  { title: "Official Documentation Starter Path", provider: "Official Docs", url: "https://roadmap.sh/", duration: "Self-paced", isFree: true, rating: 4.5 },
  { title: "Project-Based Learning", provider: "GitHub", url: "https://github.com/practical-tutorials/project-based-learning", duration: "Self-paced", isFree: true, rating: 4.6 }
];

/**
 * Returns curated course recommendations for missing skills.
 * @param {string[]} skills Missing skill labels.
 * @param {number} limit Maximum courses per skill.
 * @returns {object[]} Recommendation groups.
 */
export const getRecommendations = (skills = [], limit = 3) => skills.map((skill) => ({
  skill,
  courses: (COURSE_LIBRARY[skill] ?? DEFAULT_COURSES).slice(0, limit)
}));
