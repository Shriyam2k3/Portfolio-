export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  description: string;
  platform: string;
  profileUrl: string;
  badgeText: string;
  verifiedPoints: string[];
}

export const achievementsData: AchievementItem[] = [
  {
    id: "leetcode",
    metric: "300+",
    title: "Solved 300+ data structures and algorithms problems on LeetCode",
    description:
      "Regularly practice data structures and algorithms on LeetCode, strengthening problem-solving skills across arrays, strings, linked lists, trees, graphs, recursion, and dynamic programming.",
    platform: "LeetCode",
    profileUrl: "https://leetcode.com/u/Shriyam2k3/",
    badgeText: "LeetCode Profile",
    verifiedPoints: [
      "Solved 300+ data structures and algorithms problems on LeetCode",
      "Apply algorithmic thinking in project features such as Haversine driver matching and booking overlap validation",
      "Languages practiced: C++, Java, Python, and JavaScript",
    ],
  },
];
