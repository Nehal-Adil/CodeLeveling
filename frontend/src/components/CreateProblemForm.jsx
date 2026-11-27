import React, { useState } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Editor from "@monaco-editor/react";
import {
  Plus,
  Trash2,
  Code2,
  FileText,
  Lightbulb,
  BookOpen,
  CheckCircle2,
  Download,
} from "lucide-react";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const problemSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  constraints: z.string().min(1, "Constraints are required"),
  hints: z.string().optional(),
  editorial: z.string().optional(),
  testcases: z
    .array(
      z.object({
        input: z.string().min(1, "Input is required"),
        output: z.string().min(1, "Output is required"),
      }),
    )
    .min(1, "At least one test case is required"),
  example: z.object({
    JAVASCRIPT: z.object({
      input: z.string().min(1, "Input is required"),
      output: z.string().min(1, "Output is required"),
      explanation: z.string().optional(),
    }),
    PYTHON: z.object({
      input: z.string().min(1, "Input is required"),
      output: z.string().min(1, "Output is required"),
      explanation: z.string().optional(),
    }),
    JAVA: z.object({
      input: z.string().min(1, "Input is required"),
      output: z.string().min(1, "Output is required"),
      explanation: z.string().optional(),
    }),
  }),
  codeSnippets: z.object({
    JAVASCRIPT: z.string().min(1, "JavaScript code snippet is required"),
    PYTHON: z.string().min(1, "Python code snippet is required"),
    JAVA: z.string().min(1, "Java solution is required"),
  }),
  referenceSolutions: z.object({
    JAVASCRIPT: z.string().min(1, "JavaScript solution is required"),
    PYTHON: z.string().min(1, "Python solution is required"),
    JAVA: z.string().min(1, "Java solution is required"),
  }),
});

const sampledpData = {
  title: "Climbing Stairs",
  category: "dp", // Dynamic Programming
  description:
    "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
  difficulty: "EASY",
  tags: ["Dynamic Programming", "Math", "Memoization"],
  constraints: "1 <= n <= 45",
  hints:
    "To reach the nth step, you can either come from the (n-1)th step or the (n-2)th step.",
  editorial:
    "This is a classic dynamic programming problem. The number of ways to reach the nth step is the sum of the number of ways to reach the (n-1)th step and the (n-2)th step, forming a Fibonacci-like sequence.",
  testcases: [
    {
      input: "2",
      output: "2",
    },
    {
      input: "3",
      output: "3",
    },
    {
      input: "4",
      output: "5",
    },
  ],
  example: {
    JAVASCRIPT: {
      input: "n = 2",
      output: "2",
      explanation:
        "There are two ways to climb to the top:\n1. 1 step + 1 step\n2. 2 steps",
    },
    PYTHON: {
      input: "n = 3",
      output: "3",
      explanation:
        "There are three ways to climb to the top:\n1. 1 step + 1 step + 1 step\n2. 1 step + 2 steps\n3. 2 steps + 1 step",
    },
    JAVA: {
      input: "n = 4",
      output: "5",
      explanation:
        "There are five ways to climb to the top:\n1. 1 step + 1 step + 1 step + 1 step\n2. 1 step + 1 step + 2 steps\n3. 1 step + 2 steps + 1 step\n4. 2 steps + 1 step + 1 step\n5. 2 steps + 2 steps",
    },
  },
  codeSnippets: {
    JAVASCRIPT: `/**
* @param {number} n
* @return {number}
*/
function climbStairs(n) {
// Write your code here
}

// Parse input and execute
const readline = require('readline');
const rl = readline.createInterface({
input: process.stdin,
output: process.stdout,
terminal: false
});

rl.on('line', (line) => {
const n = parseInt(line.trim());
const result = climbStairs(n);

console.log(result);
rl.close();
});`,
    PYTHON: `class Solution:
  def climbStairs(self, n: int) -> int:
      # Write your code here
      pass

# Input parsing
if __name__ == "__main__":
  import sys
  
  # Parse input
  n = int(sys.stdin.readline().strip())
  
  # Solve
  sol = Solution()
  result = sol.climbStairs(n)
  
  # Print result
  print(result)`,
    JAVA: `import java.util.Scanner;

class Main {
  public int climbStairs(int n) {
      // Write your code here
      return 0;
  }
  
  public static void main(String[] args) {
      Scanner scanner = new Scanner(System.in);
      int n = Integer.parseInt(scanner.nextLine().trim());
      
      // Use Main class instead of Solution
      Main main = new Main();
      int result = main.climbStairs(n);
      
      System.out.println(result);
      scanner.close();
  }
}`,
  },
  referenceSolutions: {
    JAVASCRIPT: `/**
* @param {number} n
* @return {number}
*/
function climbStairs(n) {
// Base cases
if (n <= 2) {
  return n;
}

// Dynamic programming approach
let dp = new Array(n + 1);
dp[1] = 1;
dp[2] = 2;

for (let i = 3; i <= n; i++) {
  dp[i] = dp[i - 1] + dp[i - 2];
}

return dp[n];

/* Alternative approach with O(1) space
let a = 1; // ways to climb 1 step
let b = 2; // ways to climb 2 steps

for (let i = 3; i <= n; i++) {
  let temp = a + b;
  a = b;
  b = temp;
}

return n === 1 ? a : b;
*/
}

// Parse input and execute
const readline = require('readline');
const rl = readline.createInterface({
input: process.stdin,
output: process.stdout,
terminal: false
});

rl.on('line', (line) => {
const n = parseInt(line.trim());
const result = climbStairs(n);

console.log(result);
rl.close();
});`,
    PYTHON: `class Solution:
  def climbStairs(self, n: int) -> int:
      # Base cases
      if n <= 2:
          return n
      
      # Dynamic programming approach
      dp = [0] * (n + 1)
      dp[1] = 1
      dp[2] = 2
      
      for i in range(3, n + 1):
          dp[i] = dp[i - 1] + dp[i - 2]
      
      return dp[n]
      
      # Alternative approach with O(1) space
      # a, b = 1, 2
      # 
      # for i in range(3, n + 1):
      #     a, b = b, a + b
      # 
      # return a if n == 1 else b

# Input parsing
if __name__ == "__main__":
  import sys
  
  # Parse input
  n = int(sys.stdin.readline().strip())
  
  # Solve
  sol = Solution()
  result = sol.climbStairs(n)
  
  # Print result
  print(result)`,
    JAVA: `import java.util.Scanner;

class Main {
  public int climbStairs(int n) {
      // Base cases
      if (n <= 2) {
          return n;
      }
      
      // Dynamic programming approach
      int[] dp = new int[n + 1];
      dp[1] = 1;
      dp[2] = 2;
      
      for (int i = 3; i <= n; i++) {
          dp[i] = dp[i - 1] + dp[i - 2];
      }
      
      return dp[n];
      
      /* Alternative approach with O(1) space
      int a = 1; // ways to climb 1 step
      int b = 2; // ways to climb 2 steps
      
      for (int i = 3; i <= n; i++) {
          int temp = a + b;
          a = b;
          b = temp;
      }
      
      return n == 1 ? a : b;
      */
  }
  
  public static void main(String[] args) {
      Scanner scanner = new Scanner(System.in);
      int n = Integer.parseInt(scanner.nextLine().trim());
      
      // Use Main class instead of Solution
      Main main = new Main();
      int result = main.climbStairs(n);
      
      System.out.println(result);
      scanner.close();
  }
}`,
  },
};

// Sample problem data for another type of question
const sampleStringProblem = {
  title: "Valid Palindrome",
  description:
    "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers. Given a string s, return true if it is a palindrome, or false otherwise.",
  difficulty: "EASY",
  tags: ["String", "Two Pointers"],
  constraints:
    "1 <= s.length <= 2 * 10^5\ns consists only of printable ASCII characters.",
  hints:
    "Consider using two pointers, one from the start and one from the end, moving towards the center.",
  editorial:
    "We can use two pointers approach to check if the string is a palindrome. One pointer starts from the beginning and the other from the end, moving towards each other.",
  testcases: [
    {
      input: "A man, a plan, a canal: Panama",
      output: "true",
    },
    {
      input: "race a car",
      output: "false",
    },
    {
      input: " ",
      output: "true",
    },
  ],
  example: {
    JAVASCRIPT: {
      input: 's = "A man, a plan, a canal: Panama"',
      output: "true",
      explanation: '"amanaplanacanalpanama" is a palindrome.',
    },
    PYTHON: {
      input: 's = "A man, a plan, a canal: Panama"',
      output: "true",
      explanation: '"amanaplanacanalpanama" is a palindrome.',
    },
    JAVA: {
      input: 's = "A man, a plan, a canal: Panama"',
      output: "true",
      explanation: '"amanaplanacanalpanama" is a palindrome.',
    },
  },
  codeSnippets: {
    JAVASCRIPT: `/**
   * @param {string} s
   * @return {boolean}
   */
  function isPalindrome(s) {
    // Write your code here
  }
  
  // Add readline for dynamic input handling
  const readline = require('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false
  });
  
  // Process input line
  rl.on('line', (line) => {
    // Call solution with the input string
    const result = isPalindrome(line);
    
    // Output the result
    console.log(result ? "true" : "false");
    rl.close();
  });`,
    PYTHON: `class Solution:
      def isPalindrome(self, s: str) -> bool:
          # Write your code here
          pass
  
  # Input parsing
  if __name__ == "__main__":
      import sys
      # Read the input string
      s = sys.stdin.readline().strip()
      
      # Call solution
      sol = Solution()
      result = sol.isPalindrome(s)
      
      # Output result
      print(str(result).lower())  # Convert True/False to lowercase true/false`,
    JAVA: `import java.util.Scanner;

public class Main {
    public static String preprocess(String s) {
        return s.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();
    }

    public static boolean isPalindrome(String s) {
       
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();

        boolean result = isPalindrome(input);
        System.out.println(result ? "true" : "false");
    }
}
`,
  },
  referenceSolutions: {
    JAVASCRIPT: `/**
   * @param {string} s
   * @return {boolean}
   */
  function isPalindrome(s) {
    // Convert to lowercase and remove non-alphanumeric characters
    s = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    // Check if it's a palindrome
    let left = 0;
    let right = s.length - 1;
    
    while (left < right) {
      if (s[left] !== s[right]) {
        return false;
      }
      left++;
      right--;
    }
    
    return true;
  }
  
  // Add readline for dynamic input handling
  const readline = require('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false
  });
  
  // Process input line
  rl.on('line', (line) => {
    // Call solution with the input string
    const result = isPalindrome(line);
    
    // Output the result
    console.log(result ? "true" : "false");
    rl.close();
  });`,
    PYTHON: `class Solution:
      def isPalindrome(self, s: str) -> bool:
          # Convert to lowercase and keep only alphanumeric characters
          filtered_chars = [c.lower() for c in s if c.isalnum()]
          
          # Check if it's a palindrome
          return filtered_chars == filtered_chars[::-1]
  
  # Input parsing
  if __name__ == "__main__":
      import sys
      # Read the input string
      s = sys.stdin.readline().strip()
      
      # Call solution
      sol = Solution()
      result = sol.isPalindrome(s)
      
      # Output result
      print(str(result).lower())  # Convert True/False to lowercase true/false`,
    JAVA: `import java.util.Scanner;

public class Main {
    public static String preprocess(String s) {
        return s.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();
    }

    public static boolean isPalindrome(String s) {
        s = preprocess(s);
        int left = 0, right = s.length() - 1;

        while (left < right) {
            if (s.charAt(left) != s.charAt(right)) return false;
            left++;
            right--;
        }

        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();

        boolean result = isPalindrome(input);
        System.out.println(result ? "true" : "false");
    }
}
`,
  },
};

function CreateProblemForm() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(problemSchema),
    defaultValues: {
      testcases: [{ input: "", output: "" }],
      tags: [""],
      example: {
        JAVASCRIPT: { input: "", output: "", explanation: "" },
        PYTHON: { input: "", output: "", explanation: "" },
        JAVA: { input: "", output: "", explanation: "" },
      },
      codeSnippets: {
        JAVASCRIPT: "function solution() {\n  // Write your code here\n}",
        PYTHON: "def solution():\n    # Write your code here\n    pass",
        JAVA: "public class Solution {\n    public static void main(String[] args) {\n        // Write your code here\n    }\n}",
      },
      referenceSolutions: {
        JAVASCRIPT: "// Add your reference solution here",
        PYTHON: "# Add your reference solution here",
        JAVA: "// Add your reference solution here",
      },
    },
  });

  const {
    fields: testCaseFields,
    append: appendTestCase,
    remove: removeTestCase,
    replace: replaceTestCases,
  } = useFieldArray({ control, name: "testcases" });

  const {
    fields: tagFields,
    append: appendTag,
    remove: removeTag,
    replace: replaceTags,
  } = useFieldArray({ control, name: "tags" });

  const [isLoading, setIsLoading] = useState(false);
  const [sampleType, setSampleType] = useState("DP");

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      const result = await axiosInstance.post("/problems/create-problem", data);
      console.log(result.data);
      toast.success(result.data.message || "Problem created successfully!");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message || "Error creating problem!");
    } finally {
      setIsLoading(false);
    }
  };

  const loadSampleData = () => {
    const sampleData = sampleType === "DP" ? sampledpData : sampleStringProblem;

    replaceTags(sampleData.tags.map((tag) => tag));
    replaceTestCases(sampleData.testcases.map((tc) => tc));

    // reset
    reset(sampleData);
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl jbm">
      <div className="bg-[#0D1424] border border-cyan-400/20 relative overflow-hidden">
        <div className="h-1 w-full bg-linear-to-r from-transparent via-cyan-400 to-transparent opacity-50" />

        <div className="p-6 md:p-10">
          {/* HEADER SECTION */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-cyan-400/10">
            <div>
              <h2 className="orf text-2xl md:text-3xl text-white flex items-center gap-4">
                <FileText className="w-8 h-8 text-cyan-400 shadow-[0_0_10px_rgba(0,245,255,0.3)]" />
                CREATE // <span className="text-cyan-400">PROBLEM</span>
              </h2>
              <p className="text-[10px] uppercase tracking-[3px] text-cyan-400/40 mt-2">
                Database // Entry // Node_404
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-6 md:mt-0">
              <div className="flex bg-black/40 border border-cyan-400/20 p-1">
                <button
                  type="button"
                  className={`px-4 py-2 text-[10px] uppercase tracking-wider transition-all ${
                    sampleType === "DP"
                      ? "bg-cyan-400 text-black"
                      : "text-cyan-400/60 hover:text-cyan-400"
                  }`}
                  onClick={() => setSampleType("DP")}
                >
                  DP_TEMPLATE
                </button>
                <button
                  type="button"
                  className={`px-4 py-2 text-[10px] uppercase tracking-wider transition-all ${
                    sampleType === "string"
                      ? "bg-cyan-400 text-black"
                      : "text-cyan-400/60 hover:text-cyan-400"
                  }`}
                  onClick={() => setSampleType("string")}
                >
                  STRING_TEMPLATE
                </button>
              </div>

              <button
                type="button"
                className="cp-btn bg-amber-400/10 border border-amber-400/40 text-amber-400 px-4 py-2 hover:bg-amber-400 hover:text-black flex items-center gap-2"
                onClick={loadSampleData}
              >
                <Download className="w-4 h-4" />
                LOAD_SAMPLES
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2 space-y-2">
                <label className="text-[11px] uppercase tracking-[2px] text-cyan-400/60 flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-400"></span> Title Header _
                </label>
                <input
                  type="text"
                  className="cp-input w-full px-5 py-4 text-lg"
                  placeholder="E.g. Bit Manipulation Protocol"
                  {...register("title")}
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-[11px] uppercase tracking-[2px] text-cyan-400/60">
                  Description Body _
                </label>
                <textarea
                  className="cp-input w-full min-h-40 px-5 py-4 resize-y cp-scroll"
                  placeholder="Define problem constraints and objectives..."
                  {...register("description")}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] uppercase tracking-[2px] text-cyan-400/60">
                  Difficulty Rating _
                </label>
                <select
                  className="cp-input w-full px-5 py-4 appearance-none cursor-pointer"
                  {...register("difficulty")}
                >
                  <option value="EASY">EASY [LVL_01]</option>
                  <option value="MEDIUM">MEDIUM [LVL_02]</option>
                  <option value="HARD">HARD [LVL_03]</option>
                </select>
              </div>
            </div>

            {/* Tags */}
            <div className="bg-black/20 border border-cyan-400/10 p-6 relative">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm uppercase tracking-[4px] text-white flex items-center gap-3">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  Categorization // Tags
                </h3>
                <button
                  type="button"
                  className="text-[10px] border border-cyan-400/40 px-3 py-1 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all"
                  onClick={() => appendTag("")}
                >
                  + ADD_FIELD
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tagFields.map((field, index) => (
                  <div key={field.id} className="group flex gap-0">
                    <div className="bg-cyan-400/10 border border-cyan-400/20 px-3 flex items-center text-[10px] text-cyan-400/50">
                      {index + 1}
                    </div>
                    <input
                      type="text"
                      className="cp-input flex-1 border-l-0!"
                      {...register(`tags.${index}`)}
                      placeholder="Tag name"
                    />
                    <button
                      type="button"
                      className="bg-poppy/10 border border-poppy/20 px-3 hover:bg-poppy hover:text-white transition-all"
                      onClick={() => removeTag(index)}
                      disabled={tagFields.length === 1}
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Test Cases */}
            <div className="bg-black/20 border border-cyan-400/10 p-6 md:p-8 relative">
              {/* Section Header */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-cyan-400/5">
                <h3 className="text-sm md:text-base uppercase tracking-[4px] text-white flex items-center gap-3 orf">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                  Validation //{" "}
                  <span className="text-cyan-400">Test_Cases</span>
                </h3>
                <button
                  type="button"
                  className="cp-btn bg-cyan-400/10 border border-cyan-400/40 text-cyan-400 px-4 py-2 hover:bg-cyan-400 hover:text-black transition-all flex items-center gap-2"
                  onClick={() => appendTestCase({ input: "", output: "" })}
                >
                  <Plus className="w-4 h-4" /> [ ADD_NEW_CASE ]
                </button>
              </div>

              <div className="space-y-10">
                {testCaseFields.map((field, index) => (
                  <div
                    key={field.id}
                    className="relative pl-8 border-l-2 border-cyan-400/10 group"
                  >
                    {/* Test Case Number Badge */}
                    <div className="absolute -left-[11px] top-0 w-5 h-5 bg-[#0D1424] border-2 border-cyan-400 flex items-center justify-center text-[9px] text-cyan-400 font-bold">
                      {index + 1}
                    </div>

                    <div className="bg-black/30 border border-cyan-400/5 p-5 md:p-8 hover:border-cyan-400/20 transition-colors">
                      <div className="flex justify-between items-center mb-6">
                        <h4 className="jbm text-[10px] uppercase tracking-[2px] text-cyan-400/80">
                          Instance_Log :: Case_0{index + 1}
                        </h4>
                        <button
                          type="button"
                          className="text-[9px] uppercase tracking-widest text-poppy/60 hover:text-poppy flex items-center gap-2 transition-colors"
                          onClick={() => removeTestCase(index)}
                          disabled={testCaseFields.length === 1}
                        >
                          <Trash2 className="w-3 h-3" /> [ TERMINATE ]
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                        {/* INPUT FIELD */}
                        <div className="space-y-3">
                          <label className="text-[9px] uppercase tracking-[2px] text-slate-500 block">
                            Standard_Input _
                          </label>
                          <textarea
                            className="cp-input w-full min-h-28 px-4 py-3 text-xs md:text-sm bg-black/40 border-cyan-400/10 focus:border-cyan-400/40"
                            {...register(`testcases.${index}.input`)}
                            placeholder="0x00... Enter Input Stream"
                          />
                          {errors.testcases?.[index]?.input && (
                            <p className="text-[9px] text-poppy uppercase tracking-tighter">
                              !! {errors.testcases[index].input.message}
                            </p>
                          )}
                        </div>

                        {/* OUTPUT FIELD */}
                        <div className="space-y-3">
                          <label className="text-[9px] uppercase tracking-[2px] text-slate-500 block">
                            Expected_Result _
                          </label>
                          <textarea
                            className="cp-input w-full min-h-28 px-4 py-3 text-xs md:text-sm bg-black/40 border-cyan-400/10 focus:border-cyan-400/40"
                            {...register(`testcases.${index}.output`)}
                            placeholder="0x01... Define Expected Return"
                          />
                          {errors.testcases?.[index]?.output && (
                            <p className="text-[9px] text-poppy uppercase tracking-tighter">
                              !! {errors.testcases[index].output.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Global Section Error */}
              {errors.testcases && !Array.isArray(errors.testcases) && (
                <div className="mt-8 p-4 bg-poppy/5 border border-poppy/20 text-poppy text-[10px] uppercase tracking-widest jbm animate-pulse">
                  Critical Logic Error: {errors.testcases.message}
                </div>
              )}
            </div>

            {/* Code Editor Sections */}
            <div className="space-y-12">
              {["JAVASCRIPT", "PYTHON", "JAVA"].map((language) => (
                <div
                  key={language}
                  className="bg-black/20 border-l-4 border-cyan-400/30 p-6 md:p-10 relative overflow-hidden"
                >
                  {/* Decorative Background ID */}
                  <div className="absolute top-0 right-0 p-2 opacity-[0.02] pointer-events-none orf text-6xl">
                    {language}
                  </div>

                  <h3 className="orf text-xl md:text-2xl text-white mb-10 flex items-center gap-4">
                    <Code2 className="w-6 h-6 text-cyan-400 shadow-[0_0_10px_#00f5ff55]" />
                    LANGUAGE_MODULE //{" "}
                    <span className="text-cyan-400">{language}</span>
                  </h3>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Starter Code Editor */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <h4 className="jbm text-[10px] uppercase tracking-[2px] text-cyan-400/60">
                          01 // Starter_Code_Template _
                        </h4>
                      </div>
                      <div className="border border-cyan-400/20 shadow-inner bg-black/40 p-1">
                        <Controller
                          name={`codeSnippets.${language}`}
                          control={control}
                          render={({ field }) => (
                            <Editor
                              height="350px"
                              language={language.toLowerCase()}
                              theme="vs-dark"
                              value={field.value}
                              onChange={field.onChange}
                              options={{
                                minimap: { enabled: false },
                                fontSize: 13,
                                fontFamily: "JetBrains Mono",
                                lineNumbers: "on",
                                scrollBeyondLastLine: false,
                                automaticLayout: true,
                                padding: { top: 10 },
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>

                    {/* Reference Solution Editor */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <h4 className="jbm text-[10px] uppercase tracking-[2px] text-success/60 flex items-center gap-2">
                          <CheckCircle2 className="w-3 h-3" /> 02 //
                          Reference_Solution _
                        </h4>
                      </div>
                      <div className="border border-success/20 shadow-inner bg-black/40 p-1">
                        <Controller
                          name={`referenceSolutions.${language}`}
                          control={control}
                          render={({ field }) => (
                            <Editor
                              height="350px"
                              language={language.toLowerCase()}
                              theme="vs-dark"
                              value={field.value}
                              onChange={field.onChange}
                              options={{
                                minimap: { enabled: false },
                                fontSize: 13,
                                fontFamily: "JetBrains Mono",
                                lineNumbers: "on",
                                scrollBeyondLastLine: false,
                                automaticLayout: true,
                                padding: { top: 10 },
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>

                    {/* Examples Section - Spans Full Width */}
                    <div className="lg:col-span-2 bg-cyan-400/5 border border-cyan-400/10 p-6 md:p-8 space-y-8">
                      <h4 className="jbm text-[10px] uppercase tracking-[2px] text-cyan-400/80">
                        03 // Example_Metadata_Module _
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label className="text-[9px] uppercase tracking-[2px] text-slate-500">
                            Sample_Input _
                          </label>
                          <textarea
                            className="cp-input w-full min-h-24 px-4 py-3 bg-black/40"
                            {...register(`example.${language}.input`)}
                            placeholder="0x00... Input"
                          />
                        </div>

                        <div className="space-y-3">
                          <label className="text-[9px] uppercase tracking-[2px] text-slate-500">
                            Sample_Output _
                          </label>
                          <textarea
                            className="cp-input w-full min-h-24 px-4 py-3 bg-black/40"
                            {...register(`example.${language}.output`)}
                            placeholder="0x01... Output"
                          />
                        </div>

                        <div className="md:col-span-2 space-y-3">
                          <label className="text-[9px] uppercase tracking-[2px] text-slate-500">
                            Logic_Explanation _
                          </label>
                          <textarea
                            className="cp-input w-full min-h-28 px-4 py-3 bg-black/40"
                            {...register(`example.${language}.explanation`)}
                            placeholder="Describe why the above input produces the specific output sequence..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Information */}
            <div className="bg-black/20 border border-amber-400/10 p-6 md:p-8 relative">
              {/* Section Header */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-amber-400/10">
                <h3 className="text-sm md:text-base uppercase tracking-[4px] text-white flex items-center gap-3 orf">
                  <Lightbulb className="w-5 h-5 text-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.2)]" />
                  SUPPLEMENTAL //{" "}
                  <span className="text-amber-400">DATA_DOCS</span>
                </h3>
                <span className="jbm text-[9px] text-amber-400/40 uppercase tracking-widest">
                  Optional_Parameters // Active
                </span>
              </div>

              <div className="space-y-10">
                {/* Constraints Field */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-[11px] uppercase tracking-[2px] text-amber-400/60 jbm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-amber-400 animate-pulse"></span>{" "}
                      Logic_Constraints _
                    </label>
                    <span className="text-[9px] text-slate-600 jbm">
                      [ REQUIRED ]
                    </span>
                  </div>
                  <textarea
                    className="cp-input w-full min-h-28 px-4 py-3 bg-black/40 border-amber-400/10 focus:border-amber-400/40 cp-scroll jbm text-sm"
                    {...register("constraints")}
                    placeholder="e.g., 1 <= N <= 10^5..."
                  />
                  {errors.constraints && (
                    <p className="text-[9px] text-poppy uppercase tracking-tighter jbm mt-1">
                      !! ERROR: {errors.constraints.message}
                    </p>
                  )}
                </div>

                {/* Hints Field */}
                <div className="space-y-3">
                  <label className="text-[11px] uppercase tracking-[2px] text-slate-500 jbm">
                    Optimization_Hints _
                  </label>
                  <textarea
                    className="cp-input w-full min-h-28 px-4 py-3 bg-black/40 border-white/5 focus:border-amber-400/40 cp-scroll jbm text-sm"
                    {...register("hints")}
                    placeholder="Suggest potential algorithmic approaches..."
                  />
                </div>

                {/* Editorial Field */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-[11px] uppercase tracking-[2px] text-slate-500 jbm">
                      System_Editorial // Full_Solution_Walkthrough _
                    </label>
                    <span className="text-[9px] text-slate-600 jbm">
                      [ MARKDOWN_SUPPORTED ]
                    </span>
                  </div>
                  <textarea
                    className="cp-input w-full min-h-48 px-4 py-3 bg-black/40 border-white/5 focus:border-cyan-400/40 cp-scroll jbm text-sm"
                    {...register("editorial")}
                    placeholder="Explain the optimal time complexity and step-by-step logic..."
                  />
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-cyan-400/20 flex flex-col md:flex-row justify-between items-center gap-6">
              {/* System Status Readout */}
              <div className="jbm text-[10px] space-y-1 text-cyan-400/40 uppercase tracking-[2px]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"></span>
                  Ready for Deployment
                </div>
                <div className="pl-3.5">Package Size: Optimized</div>
              </div>

              <div className="card-actions justify-end w-full md:w-auto">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`
        group relative overflow-hidden px-10 py-4 orf font-black tracking-tighter transition-all duration-500
        ${
          isLoading
            ? "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed"
            : "bg-cyan-400 text-black border border-cyan-300 hover:bg-white hover:shadow-[0_0_30px_rgba(0,245,255,0.5)] active:scale-95"
        }
      `}
                >
                  {/* Glitch Effect Overlay (on hover) */}
                  <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>

                  <div className="relative flex items-center gap-3">
                    {isLoading ? (
                      <>
                        <span className="loading loading-spinner loading-sm"></span>
                        <span className="animate-pulse">
                          COMMITTING_CHANGES...
                        </span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-5 h-5 transition-transform group-hover:scale-110" />
                        <span className="text-lg">COMMIT_TO_DATABASE</span>
                      </>
                    )}
                  </div>
                </button>
              </div>
            </div>
          </form>
        </div>

        <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none">
          <FileText size={400} />
        </div>
      </div>
    </div>
  );
}

export default CreateProblemForm;
