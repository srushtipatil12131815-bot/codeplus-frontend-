const mongoose = require('mongoose');
require('dotenv').config();

const Problem = require('./models/Problem');

const problems = [
    // ARRAY
    {
        title: "Two Sum",
        difficulty: "Easy",
        topic: "Array",
        description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
        examples: [{ input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "nums[0] + nums[1] == 9" }],
        constraints: "2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9"
    },
    {
        title: "Best Time to Buy and Sell Stock",
        difficulty: "Easy",
        topic: "Array",
        description: "Find the maximum profit you can achieve by buying and selling a stock on different days.",
        examples: [{ input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy on day 2, sell on day 5" }],
        constraints: "1 <= prices.length <= 10^5\n0 <= prices[i] <= 10^4"
    },
    {
        title: "Contains Duplicate",
        difficulty: "Easy",
        topic: "Array",
        description: "Given an integer array nums, return true if any value appears at least twice in the array.",
        examples: [{ input: "nums = [1,2,3,1]", output: "true" }],
        constraints: "1 <= nums.length <= 10^5"
    },
    {
        title: "Maximum Subarray",
        difficulty: "Medium",
        topic: "Array",
        description: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
        examples: [{ input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "Subarray [4,-1,2,1] has the largest sum 6" }],
        constraints: "1 <= nums.length <= 10^5"
    },
    {
        title: "Product of Array Except Self",
        difficulty: "Medium",
        topic: "Array",
        description: "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].",
        examples: [{ input: "nums = [1,2,3,4]", output: "[24,12,8,6]" }],
        constraints: "2 <= nums.length <= 10^5"
    },

    // STRING
    {
        title: "Valid Anagram",
        difficulty: "Easy",
        topic: "String",
        description: "Given two strings s and t, return true if t is an anagram of s, and false otherwise.",
        examples: [{ input: "s = 'anagram', t = 'nagaram'", output: "true" }],
        constraints: "1 <= s.length, t.length <= 5 * 10^4"
    },
    {
        title: "Valid Palindrome",
        difficulty: "Easy",
        topic: "String",
        description: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.",
        examples: [{ input: "s = 'A man, a plan, a canal: Panama'", output: "true" }],
        constraints: "1 <= s.length <= 2 * 10^5"
    },
    {
        title: "Longest Substring Without Repeating Characters",
        difficulty: "Medium",
        topic: "String",
        description: "Given a string s, find the length of the longest substring without repeating characters.",
        examples: [{ input: "s = 'abcabcbb'", output: "3", explanation: "The answer is 'abc', with the length of 3" }],
        constraints: "0 <= s.length <= 5 * 10^4"
    },
    {
        title: "Longest Palindromic Substring",
        difficulty: "Medium",
        topic: "String",
        description: "Given a string s, return the longest palindromic substring in s.",
        examples: [{ input: "s = 'babad'", output: "'bab'" }],
        constraints: "1 <= s.length <= 1000"
    },
    {
        title: "Group Anagrams",
        difficulty: "Medium",
        topic: "String",
        description: "Given an array of strings strs, group the anagrams together.",
        examples: [{ input: "strs = ['eat','tea','tan','ate','nat','bat']", output: "[['bat'],['nat','tan'],['ate','eat','tea']]" }],
        constraints: "1 <= strs.length <= 10^4"
    },

    // LINKED LIST
    {
        title: "Reverse Linked List",
        difficulty: "Easy",
        topic: "Linked List",
        description: "Given the head of a singly linked list, reverse the list, and return the reversed list.",
        examples: [{ input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" }],
        constraints: "0 <= Node.val <= 5000"
    },
    {
        title: "Merge Two Sorted Lists",
        difficulty: "Easy",
        topic: "Linked List",
        description: "Merge two sorted linked lists and return it as a sorted list.",
        examples: [{ input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]" }],
        constraints: "0 <= Node.val <= 100"
    },
    {
        title: "Linked List Cycle",
        difficulty: "Easy",
        topic: "Linked List",
        description: "Given head of a linked list, determine if the linked list has a cycle in it.",
        examples: [{ input: "head = [3,2,0,-4]", output: "true" }],
        constraints: "0 <= Node.val <= 10^5"
    },

    // TREE
    {
        title: "Maximum Depth of Binary Tree",
        difficulty: "Easy",
        topic: "Tree",
        description: "Given the root of a binary tree, return its maximum depth.",
        examples: [{ input: "root = [3,9,20,null,null,15,7]", output: "3" }],
        constraints: "0 <= Node.val <= 100"
    },
    {
        title: "Invert Binary Tree",
        difficulty: "Easy",
        topic: "Tree",
        description: "Given the root of a binary tree, invert the tree, and return its root.",
        examples: [{ input: "root = [4,2,7,1,3,6,9]", output: "[4,7,2,9,6,3,1]" }],
        constraints: "0 <= Node.val <= 100"
    },
    {
        title: "Validate Binary Search Tree",
        difficulty: "Medium",
        topic: "Tree",
        description: "Given the root of a binary tree, determine if it is a valid binary search tree (BST).",
        examples: [{ input: "root = [2,1,3]", output: "true" }],
        constraints: "0 <= Node.val <= 2^31 - 1"
    },
    {
        title: "Level Order Traversal",
        difficulty: "Medium",
        topic: "Tree",
        description: "Given the root of a binary tree, return the level order traversal of its nodes' values.",
        examples: [{ input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]" }],
        constraints: "0 <= Node.val <= 1000"
    },

    // GRAPH
    {
        title: "Number of Islands",
        difficulty: "Medium",
        topic: "Graph",
        description: "Given an m x n 2D binary grid which represents a map of '1's (land) and '0's (water), return the number of islands.",
        examples: [{ input: "grid = [['1','1','0'],['0','1','0'],['0','0','1']]", output: "2" }],
        constraints: "1 <= grid.length, grid[0].length <= 300"
    },
    {
        title: "Clone Graph",
        difficulty: "Medium",
        topic: "Graph",
        description: "Given a reference of a node in a connected undirected graph, return a deep copy (clone) of the graph.",
        examples: [{ input: "adjList = [[2,4],[1,3],[2,4],[1,3]]", output: "[[2,4],[1,3],[2,4],[1,3]]" }],
        constraints: "1 <= Node.val <= 100"
    },

    // DYNAMIC PROGRAMMING
    {
        title: "Climbing Stairs",
        difficulty: "Easy",
        topic: "Dynamic Programming",
        description: "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
        examples: [{ input: "n = 3", output: "3", explanation: "1+1+1, 1+2, 2+1" }],
        constraints: "1 <= n <= 45"
    },
    {
        title: "House Robber",
        difficulty: "Medium",
        topic: "Dynamic Programming",
        description: "You are a professional robber planning to rob houses along a street. You cannot rob two adjacent houses. Return the maximum amount of money you can rob.",
        examples: [{ input: "nums = [1,2,3,1]", output: "4" }],
        constraints: "1 <= nums.length <= 100"
    },
    {
        title: "Coin Change",
        difficulty: "Medium",
        topic: "Dynamic Programming",
        description: "Given an array of coins and an amount, return the fewest number of coins needed to make up that amount.",
        examples: [{ input: "coins = [1,5,10], amount = 11", output: "2" }],
        constraints: "1 <= coins.length <= 12"
    },
    {
        title: "Longest Common Subsequence",
        difficulty: "Medium",
        topic: "Dynamic Programming",
        description: "Given two strings text1 and text2, return the length of their longest common subsequence.",
        examples: [{ input: "text1 = 'abcde', text2 = 'ace'", output: "3" }],
        constraints: "1 <= text1.length, text2.length <= 1000"
    },

    // STACK
    {
        title: "Valid Parentheses",
        difficulty: "Easy",
        topic: "Stack",
        description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
        examples: [{ input: "s = '()[]{}'", output: "true" }],
        constraints: "1 <= s.length <= 10^4"
    },
    {
        title: "Min Stack",
        difficulty: "Medium",
        topic: "Stack",
        description: "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.",
        examples: [{ input: "push(-2), push(0), push(-3), getMin()", output: "-3" }],
        constraints: "-2^31 <= val <= 2^31 - 1"
    },

    // HEAP
    {
        title: "Kth Largest Element in Array",
        difficulty: "Medium",
        topic: "Heap",
        description: "Given an integer array nums and an integer k, return the kth largest element in the array.",
        examples: [{ input: "nums = [3,2,1,5,6,4], k = 2", output: "5" }],
        constraints: "1 <= k <= nums.length <= 10^5"
    },
    {
        title: "Top K Frequent Elements",
        difficulty: "Medium",
        topic: "Heap",
        description: "Given an integer array nums and an integer k, return the k most frequent elements.",
        examples: [{ input: "nums = [1,1,1,2,2,3], k = 2", output: "[1,2]" }],
        constraints: "1 <= nums.length <= 10^5"
    },

    // BINARY SEARCH
    {
        title: "Binary Search",
        difficulty: "Easy",
        topic: "Binary Search",
        description: "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums.",
        examples: [{ input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" }],
        constraints: "1 <= nums.length <= 10^4"
    },
    {
        title: "Find Minimum in Rotated Sorted Array",
        difficulty: "Medium",
        topic: "Binary Search",
        description: "Given the sorted rotated array nums of unique elements, return the minimum element of this array.",
        examples: [{ input: "nums = [3,4,5,1,2]", output: "1" }],
        constraints: "1 <= nums.length <= 5000"
    },

    // HARD
    {
        title: "Trapping Rain Water",
        difficulty: "Hard",
        topic: "Array",
        description: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
        examples: [{ input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6" }],
        constraints: "n == height.length\n1 <= n <= 2 * 10^4"
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB Connected');

        await Problem.deleteMany({});
        console.log('🗑️ Old problems deleted');

        await Problem.insertMany(problems);
        console.log(`✅ ${problems.length} problems added successfully!`);

        mongoose.disconnect();
        console.log('✅ Done!');

    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
};

seedDB();
