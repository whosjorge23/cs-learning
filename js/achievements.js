const achievementData = [
    {
        id: 'first-steps',
        title: 'First Steps',
        icon: '🌱',
        desc: 'Complete your first lesson.',
        check: (app) => app.completedLessons.length >= 1
    },
    {
        id: 'fast-learner',
        title: 'Curious Learner',
        icon: '🚀',
        desc: 'Complete both lessons.',
        check: (app) => app.completedLessons.length >= 2
    },
    {
        id: 'perfectionist',
        title: 'Perfectionist',
        icon: '🎯',
        desc: 'Maintain a GPA of 4.0.',
        check: (app) => app.gpa >= 4.0
    },
    {
        id: 'honor-roll',
        title: 'Honor Roll',
        icon: '📜',
        desc: 'Reach a GPA of 3.5 or higher.',
        check: (app) => app.gpa >= 3.5
    },
    {
        id: 'daily-discipline',
        title: 'Daily Discipline',
        icon: '🔥',
        desc: 'Reach a 3-day daily challenge streak.',
        check: (app) => app.streak >= 3
    },
    {
        id: 'week-warrior',
        title: 'Week Warrior',
        icon: '📅',
        desc: 'Reach a 7-day daily challenge streak.',
        check: (app) => app.streak >= 7
    },
    {
        id: 'sharp-mind',
        title: 'Sharp Mind',
        icon: '🧠',
        desc: 'Maintain an average quiz accuracy of 80% or higher.',
        check: (app) => app.getAverageAccuracy() >= 80
    },
    {
        id: 'precision-player',
        title: 'Precision Player',
        icon: '🎯',
        desc: 'Maintain an average quiz accuracy of 90% or higher.',
        check: (app) => app.getAverageAccuracy() >= 90
    },
    {
        id: 'foundations-finished',
        title: 'Path Explorer',
        icon: '🏗️',
        desc: 'Complete every lesson in the Data & Information path.',
        check: (app) => app.hasCompletedPath('Data & Information')
    },
    {
        id: 'logic-runner',
        title: 'Multimedia Mind',
        icon: '🧩',
        desc: 'Master the pictures and sound lesson.',
        check: (app) => app.completedLessons.includes('multimedia')
    },
    {
        id: 'perfect-debut',
        title: 'Perfect Debut',
        icon: '🥇',
        desc: 'Get a perfect score on your first attempt in any lesson.',
        check: (app) => app.firstTryPerfectLessons.length >= 1
    },
    {
        id: 'flawless-trio',
        title: 'Flawless Trio',
        icon: '💯',
        desc: 'Earn a perfect first-try score in both lessons.',
        check: (app) => app.firstTryPerfectLessons.length >= 2
    },
    {
        id: 'beginner-graduate',
        title: 'Beginner Graduate',
        icon: '🎓',
        desc: 'Complete every Beginner lesson.',
        check: (app) => app.getCompletedLessonsByLevel('Beginner') ===
            lessonData.filter(lesson => lesson.level === 'Beginner').length
    }
];
