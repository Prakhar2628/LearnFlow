export const courseData = {
  // Programming Languages
  python: {
    title: "Python Programming",
    description: "Comprehensive Python programming from basics to advanced concepts",
    category: "Programming Languages",
    duration: "3-4 months",
    sections: [
      {
        title: "Python Basics",
        topics: ["Variables & Data Types", "Control Flow", "Functions", "OOP Basics"],
        resources: {
          videos: [
            { title: "Python for Beginners", url: "https://www.youtube.com/watch?v=_uQrJ0TkZlc" },
            { title: "Python OOP", url: "https://www.youtube.com/watch?v=ZDa-Z5JzLYM" }
          ],
          references: [
            { title: "Python Documentation", url: "https://docs.python.org/3/" },
            { title: "W3Schools Python", url: "https://www.w3schools.com/python/" }
          ]
        }
      },
      {
        title: "Advanced Python",
        topics: ["Decorators", "Generators", "Context Managers", "Multithreading"],
        resources: {
          videos: [
            { title: "Advanced Python Features", url: "https://www.youtube.com/watch?v=HGOBQPFzWKo" }
          ],
          references: [
            { title: "Real Python", url: "https://realpython.com/" }
          ]
        }
      }
    ]
  },

  cpp: {
    title: "C++ Programming",
    description: "Master C++ from fundamentals to advanced topics",
    category: "Programming Languages",
    duration: "4-5 months",
    sections: [
      {
        title: "C++ Fundamentals",
        topics: ["Basics", "Functions", "Classes & Objects", "Templates"],
        resources: {
          videos: [
            { title: "C++ Tutorial for Beginners", url: "https://www.youtube.com/watch?v=vLnPwxZdW4Y" }
          ],
          references: [
            { title: "CPlusPlus", url: "https://www.cplusplus.com/doc/tutorial/" }
          ]
        }
      }
    ]
  },

  // Data Structures & Algorithms
  dsa: {
    title: "Data Structures & Algorithms",
    description: "Essential DSA concepts and problem-solving techniques",
    category: "Computer Science",
    duration: "6 months",
    sections: [
      {
        title: "Basic Data Structures",
        topics: ["Arrays", "Linked Lists", "Stacks", "Queues"],
        resources: {
          videos: [
            { title: "DSA Full Course", url: "https://www.youtube.com/watch?v=RBSGKlAvoiM" }
          ],
          references: [
            { title: "GeeksforGeeks DSA", url: "https://www.geeksforgeeks.org/data-structures/" }
          ]
        }
      },
      {
        title: "Advanced Data Structures",
        topics: ["Trees", "Graphs", "Hash Tables", "Heaps"],
        resources: {
          videos: [
            { title: "Advanced DSA", url: "https://www.youtube.com/watch?v=09_LlHjoEiY" }
          ],
          references: [
            { title: "Visualgo", url: "https://visualgo.net/" }
          ]
        }
      }
    ]
  },

  // Data Science
  datascience: {
    title: "Data Science",
    description: "Complete data science pipeline and machine learning",
    category: "Data Science",
    duration: "8 months",
    sections: [
      {
        title: "Data Analysis",
        topics: ["Pandas", "NumPy", "Data Visualization", "Statistical Analysis"],
        resources: {
          videos: [
            { title: "Data Science Full Course", url: "https://www.youtube.com/watch?v=ua-CiDNNj30" }
          ],
          references: [
            { title: "Kaggle Courses", url: "https://www.kaggle.com/learn" }
          ]
        }
      }
    ]
  },

  // Cloud Computing
  cloud: {
    title: "Cloud Computing",
    description: "Cloud platforms and distributed systems",
    category: "Cloud Computing",
    duration: "5 months",
    sections: [
      {
        title: "Cloud Basics",
        topics: ["AWS", "Azure", "Google Cloud", "Cloud Architecture"],
        resources: {
          videos: [
            { title: "AWS Tutorial", url: "https://www.youtube.com/watch?v=3hLmDS179YE" }
          ],
          references: [
            { title: "AWS Documentation", url: "https://docs.aws.amazon.com/" }
          ]
        }
      }
    ]
  },

  // Computer Networks
  cn: {
    title: "Computer Networks",
    description: "Networking concepts and protocols",
    category: "Computer Science",
    duration: "4 months",
    sections: [
      {
        title: "Network Fundamentals",
        topics: ["OSI Model", "TCP/IP", "Routing", "Network Security"],
        resources: {
          videos: [
            { title: "Computer Networks", url: "https://www.youtube.com/watch?v=QKfk7YFILws" }
          ],
          references: [
            { title: "Networking Notes", url: "https://www.geeksforgeeks.org/computer-network-tutorials/" }
          ]
        }
      }
    ]
  },

  // Operating Systems
  os: {
    title: "Operating Systems",
    description: "Operating system concepts and implementation",
    category: "Computer Science",
    duration: "4 months",
    sections: [
      {
        title: "OS Concepts",
        topics: ["Process Management", "Memory Management", "File Systems", "Synchronization"],
        resources: {
          videos: [
            { title: "Operating Systems", url: "https://www.youtube.com/watch?v=vBURTt97EkA" }
          ],
          references: [
            { title: "OS Notes", url: "https://www.geeksforgeeks.org/operating-systems/" }
          ]
        }
      }
    ]
  },

  // Database Management Systems
  dbms: {
    title: "Database Management Systems",
    description: "Database design and management",
    category: "Computer Science",
    duration: "3 months",
    sections: [
      {
        title: "Database Fundamentals",
        topics: ["SQL", "Normalization", "Transactions", "Concurrency Control"],
        resources: {
          videos: [
            { title: "DBMS Tutorial", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY" }
          ],
          references: [
            { title: "DBMS Notes", url: "https://www.geeksforgeeks.org/dbms/" }
          ]
        }
      }
    ]
  },

  // Web Development
  webdev: {
    title: "Web Development",
    description: "Full-stack web development",
    category: "Web Development",
    duration: "6 months",
    sections: [
      {
        title: "Frontend",
        topics: ["HTML", "CSS", "JavaScript", "React"],
        resources: {
          videos: [
            { title: "Web Dev Course", url: "https://www.youtube.com/watch?v=Q8NPQ2RgWyg" }
          ],
          references: [
            { title: "MDN Docs", url: "https://developer.mozilla.org/" }
          ]
        }
      }
    ]
  },

  // Machine Learning
  ml: {
    title: "Machine Learning",
    description: "Machine learning algorithms and applications",
    category: "Data Science",
    duration: "6 months",
    sections: [
      {
        title: "ML Basics",
        topics: ["Supervised Learning", "Unsupervised Learning", "Neural Networks"],
        resources: {
          videos: [
            { title: "ML Course", url: "https://www.youtube.com/watch?v=GwIo3gDZCVQ" }
          ],
          references: [
            { title: "ML Documentation", url: "https://scikit-learn.org/stable/" }
          ]
        }
      }
    ]
  }
};

// Keyword matching function using Levenshtein distance
export function findBestMatch(searchTerm, courseData) {
  const searchTermLower = searchTerm.toLowerCase();
  const words = searchTermLower.split(' ');
  
  // Keywords to course mappings
  const keywordMap = {
    'python': 'python',
    'programming': 'python',
    'cpp': 'cpp',
    'c++': 'cpp',
    'data structures': 'dsa',
    'algorithms': 'dsa',
    'dsa': 'dsa',
    'data science': 'datascience',
    'analytics': 'datascience',
    'cloud': 'cloud',
    'aws': 'cloud',
    'azure': 'cloud',
    'networks': 'cn',
    'networking': 'cn',
    'cn': 'cn',
    'operating system': 'os',
    'os': 'os',
    'database': 'dbms',
    'sql': 'dbms',
    'dbms': 'dbms',
    'web': 'webdev',
    'website': 'webdev',
    'frontend': 'webdev',
    'backend': 'webdev',
    'machine learning': 'ml',
    'ml': 'ml',
    'ai': 'ml'
  };

  // Find matching keywords
  const matches = words.map(word => {
    let bestMatch = null;
    let highestScore = 0;

    for (const [keyword, courseId] of Object.entries(keywordMap)) {
      const score = similarity(word, keyword);
      if (score > highestScore && score > 0.6) { // Threshold for similarity
        highestScore = score;
        bestMatch = courseId;
      }
    }
    return { word, match: bestMatch, score: highestScore };
  }).filter(m => m.match);

  // Return the best matching course based on highest similarity score
  if (matches.length > 0) {
    const bestMatch = matches.reduce((a, b) => a.score > b.score ? a : b);
    return courseData[bestMatch.match];
  }

  return null;
}

// Helper function to calculate string similarity (Levenshtein distance based)
function similarity(s1, s2) {
  const longer = s1.length > s2.length ? s1 : s2;
  const shorter = s1.length > s2.length ? s2 : s1;
  
  if (longer.length === 0) return 1.0;
  
  const editDistance = levenshteinDistance(longer, shorter);
  return (longer.length - editDistance) / longer.length;
}

function levenshteinDistance(s1, s2) {
  if (s1.length < s2.length) return levenshteinDistance(s2, s1);

  if (s2.length === 0) return s1.length;

  let previous = Array.from({ length: s2.length + 1 }, (_, i) => i);
  let current = Array(s2.length + 1);

  for (let i = 0; i < s1.length; i++) {
    current[0] = i + 1;

    for (let j = 0; j < s2.length; j++) {
      const cost = s1[i] === s2[j] ? 0 : 1;
      current[j + 1] = Math.min(
        current[j] + 1,
        previous[j + 1] + 1,
        previous[j] + cost
      );
    }

    [previous, current] = [current, previous];
  }

  return previous[s2.length];
}