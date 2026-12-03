import type { CompetitivePlatform, TopicGroup } from "@/types/portfolio";
import { profile } from "@/data/profile";

/**
 * Competitive Programming & Developer Platforms
 * ---------------------------------------------
 * Includes verified SkillRack, LeetCode, CodeChef, and HackerRank credentials.
 */
export const competitivePlatforms: CompetitivePlatform[] = [
  {
    id: "skillrack",
    name: "SkillRack",
    metric: "1750+",
    metricLabel: "Problems Solved",
    handle: "ID: 557927",
    profileUrl: profile.social.skillrack,
    note: "Consistent problem-solving across arrays, strings, loops, and logic.",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    metric: "350+",
    metricLabel: "DSA Problems",
    handle: "Kavinesh_M",
    profileUrl: profile.social.leetcode,
    note: "Data structures, algorithmic patterns, and complexity optimization.",
  },
  {
    id: "codechef",
    name: "CodeChef",
    metric: "350+",
    metricLabel: "Problems Solved",
    handle: "kavinesh_m",
    profileUrl: profile.social.codechef,
    note: "Greedy logic, sorting, hashing, and contest problem solving.",
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    metric: "3★",
    metricLabel: "Java · C++ · C · PS",
    handle: "kavineshm2008",
    profileUrl: profile.social.hackerrank,
    note: "Verified 3-star badges in Java, C++, C, and Problem Solving.",
  },
];

export const dsaTopicGroups: TopicGroup[] = [
  {
    group: "Linear & Searching",
    topics: ["Arrays", "Strings", "Searching", "Sorting", "Linked Lists"],
  },
  {
    group: "ADTs & Hashing",
    topics: ["Stacks", "Queues", "Hashing"],
  },
  {
    group: "Graphs & DP",
    topics: ["Trees", "Graphs", "Dynamic Programming"],
  },
  {
    group: "Core CS",
    topics: ["SQL", "DBMS", "OOP"],
  },
];

export const allPracticedTopics = dsaTopicGroups.flatMap((group) => group.topics);
