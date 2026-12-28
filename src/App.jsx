import React, { useEffect, useMemo, useRef, useState } from 'react';
import chicagoWallpaper from './ny wallpaper.jpg';
import nightCityWallpaper from './triston-dunn-rfj_wOYQkus-unsplash.jpg';
import { createClient } from '@supabase/supabase-js';
import { jsPDF } from 'jspdf';
import {
  Activity, CalendarDays, Clock3, Dumbbell, Flame, Pencil, Plus, Trash2,
  BookOpen, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, RefreshCw, AlertTriangle,
  Check, X, Users, NotebookPen, KeyRound, Eye, EyeOff, ArrowUpRight, LockKeyhole,
  MessageCircle, Send, Code2, Copy, Image as ImageIcon, Paperclip, FileText
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend
} from 'recharts';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

const DSA_QUOTES = [
  "The problem that takes you three hours today might take you three minutes tomorrow.",
  "Every wrong submission teaches you something the accepted one never could.",
  "Behind every efficient algorithm is a thousand inefficient attempts.",
  "You aren't just solving problems. You're training your mind to think differently.",
  "The goal isn't to solve more problems. It's to become someone who can solve harder ones.",
  "Progress is quiet: one concept understood, one bug fixed, one attempt improved.",
  "An hour of focused practice beats an evening of distracted studying.",
  "Your future skill is built by the problems you refuse to give up on.",
  "Don't fear the blank editor. It's where every solution begins.",
  "Understanding why code fails is part of learning how to make it work.",
  "One more problem today is one less unknown tomorrow.",
  "Consistency turns difficult topics into familiar territory.",
  "Debugging isn't a detour; it's part of the route.",
  "Every edge case you discover makes your thinking sharper.",
  "Slow progress is still progress, as long as you keep moving.",
  "Learn the pattern, not just the answer.",
  "Your first solution doesn't need to be optimal. It needs to teach you something.",
  "Every time you trace an algorithm, you train your reasoning.",
  "Hard problems become manageable when you break them into smaller ones.",
  "Don't compare your chapter one to someone else's chapter twenty.",
  "The code you write today is practice for the code you'll understand tomorrow.",
  "An accepted submission is a checkpoint, not the finish line.",
  "Master the basics until they become tools you can trust.",
  "Keep showing up, especially when motivation doesn't.",
  "One clear thought is worth more than ten rushed lines of code.",
  "Every bug has something to teach if you investigate it patiently.",
  "Build your logic one small step at a time.",
  "Struggle isn't proof you can't do it; it's evidence you're learning.",
  "Today's confusion can become tomorrow's intuition.",
  "Read the problem twice. Think once. Then start coding.",
  "Train yourself to explain the solution before you type it.",
  "Strong problem solvers are made through deliberate practice.",
  "Your pace matters less than your direction.",
  "Don't memorize complexity; understand what makes an algorithm expensive.",
  "A failed test case is useful information, not a personal failure.",
  "Keep asking what happens at the boundaries.",
  "Every revision makes your fundamentals more reliable.",
  "Patience is a technical skill too.",
  "Make your next attempt more informed than your last.",
  "Small daily wins compound into serious ability.",
  "Think clearly, code carefully, test thoroughly.",
  "Learn to enjoy the process of finding the mistake.",
  "One data structure understood deeply beats five memorized vaguely.",
  "Your logic improves every time you challenge an assumption.",
  "Don't rush past the fundamentals; they support everything ahead.",
  "Practice until the pattern feels familiar, then until you can explain it.",
  "Every problem is a chance to improve how you think.",
  "Stay curious when a solution surprises you.",
  "Efficiency comes after correctness and understanding.",
  "Be consistent enough that progress has no choice but to accumulate.",
  "Some days you solve the problem; some days the problem teaches you.",
  "Make your reasoning stronger with every submission.",
  "Focus on the next step, not the entire mountain.",
  "Great solutions begin with patient problem analysis.",
  "Learn from editorials, then rebuild the idea yourself.",
  "Your ability grows when you work just beyond your comfort zone.",
  "Don't let one difficult question define your ability.",
  "Every concept clicks when you give it focused attention.",
  "Keep a note of mistakes; don't keep repeating them.",
  "Think in examples before you think in code.",
  "Clarity first. Optimization next.",
  "One focused session can change how you see a topic.",
  "Build habits that keep working after motivation fades.",
  "Treat each constraint as a clue.",
  "Practice makes your first instinct more accurate.",
  "Don't chase shortcuts around concepts you haven't understood.",
  "Strengthen a weak topic before it becomes a bigger gap.",
  "Every solved problem adds another tool to your toolkit.",
  "Be proud of the reasoning, not just the green tick.",
  "Learn when a simple solution is enough.",
  "Good code comes from clear thinking.",
  "Every attempt is useful when you review it honestly.",
  "Keep your curiosity bigger than your frustration.",
  "Make time to revisit what you learned.",
  "Your future self will thank you for today's discipline.",
  "Don't stop at “it works”; ask why it works.",
  "Learn the trade-offs behind every approach.",
  "Turn mistakes into test cases for your understanding.",
  "Stay deliberate: understand, implement, test, reflect.",
  "Even ten focused minutes can keep a learning streak alive.",
  "Complexity is less intimidating when you calculate it step by step.",
  "Strong fundamentals make unfamiliar problems less frightening.",
  "Don't wait to feel ready; start with what you know.",
  "Every problem you revisit becomes less intimidating.",
  "Let curiosity lead when the answer isn't obvious.",
  "Practice recognizing patterns across different problems.",
  "Your solution improves when your questions improve.",
  "Be methodical when the output doesn't match your expectation.",
  "One concept at a time is a powerful way forward.",
  "Don't confuse being stuck with standing still.",
  "Make deliberate practice part of your daily routine.",
  "Every clean explanation is proof of deeper understanding.",
  "Learn to spot the simplest correct approach.",
  "Keep going until the idea makes sense, not just until code compiles.",
  "Today's effort is building tomorrow's confidence.",
  "Reviewing an old problem can reveal how much you've grown.",
  "Take breaks, reset, and return with a clearer mind.",
  "Your consistency is an advantage that grows with time.",
  "Think independently before looking for a hint.",
  "Measure progress by understanding, not only problem counts."
];

const PRACTICE_RAW = String.raw`Patterns|118|E|Build Pascal's triangle
Patterns|119|E|Build one row of Pascal's triangle
Patterns|6|M|Zigzag string conversion
Arrays|1|E|Pair with target sum
Arrays|26|E|Remove duplicates from sorted array
Arrays|27|E|Remove a given value
Arrays|283|E|Move zeroes to the end
Arrays|121|E|Best time to buy and sell stock
Arrays|53|M|Maximum subarray sum
Arrays|238|M|Product of array except self
Arrays|189|M|Rotate array
Arrays|15|M|Triplets that sum to zero
Arrays|41|H|First missing positive
2D Arrays|1672|E|Richest customer's wealth
2D Arrays|867|E|Transpose matrix
2D Arrays|566|E|Reshape matrix
2D Arrays|1572|E|Diagonal sum
2D Arrays|48|M|Rotate image
2D Arrays|54|M|Spiral traversal
2D Arrays|59|M|Generate spiral matrix
2D Arrays|73|M|Set matrix zeroes
2D Arrays|74|M|Search a fully sorted matrix
2D Arrays|240|M|Search a row- and column-sorted matrix
Sorting|88|E|Merge sorted arrays
Sorting|977|E|Sorted squares
Sorting|905|E|Sort even numbers first
Sorting|1122|E|Sort by another array's order
Sorting|912|M|Sort array
Sorting|75|M|Sort 0s, 1s and 2s
Sorting|56|M|Merge intervals
Sorting|179|M|Form the largest number
Sorting|147|M|Insertion sort linked list
Sorting|164|M|Maximum gap in sorted order
Binary Search|704|E|Find target
Binary Search|35|E|Insert position
Binary Search|278|E|First bad version
Binary Search|69|E|Integer square root
Binary Search|34|M|First and last position
Binary Search|33|M|Search rotated array
Binary Search|153|M|Minimum in rotated array
Binary Search|162|M|Find peak element
Binary Search|875|M|Minimum banana eating speed
Binary Search|4|H|Median of two sorted arrays
Strings|125|E|Valid palindrome
Strings|242|E|Valid anagram
Strings|14|E|Longest common prefix
Strings|28|E|First occurrence in a string
Strings|3|M|Longest substring without repeating characters
Strings|49|M|Group anagrams
Strings|5|M|Longest palindromic substring
Strings|151|M|Reverse word order
Strings|443|M|String compression
Strings|76|H|Minimum window substring
Java Collections|349|E|Unique array intersection
Java Collections|350|E|Intersection with duplicates
Java Collections|387|E|First unique character
Java Collections|1656|E|Ordered data stream
Java Collections|451|M|Sort characters by frequency
Java Collections|692|M|Top K frequent words
Java Collections|729|M|Calendar without double booking
Java Collections|846|M|Group cards into consecutive hands
Java Collections|981|M|Time-based key-value store
Java Collections|2336|M|Smallest number in infinite set
Bit Manipulation|136|E|Single number
Bit Manipulation|191|E|Count set bits
Bit Manipulation|231|E|Power of two
Bit Manipulation|338|E|Bit counts from 0 to n
Bit Manipulation|268|E|Missing number
Bit Manipulation|190|E|Reverse bits
Bit Manipulation|371|M|Add without plus or minus
Bit Manipulation|137|M|Single number among triples
Bit Manipulation|201|M|Bitwise AND of range
Bit Manipulation|260|M|Two unique numbers
Recursion|509|E|Fibonacci number
Recursion|326|E|Power of three
Recursion|342|E|Power of four
Recursion|344|E|Reverse string
Recursion|50|M|x raised to power n
Recursion|779|M|Kth grammar
Recursion|24|M|Swap linked list pairs
Recursion|394|M|Decode nested string
Recursion|390|M|Elimination game
Recursion|1823|M|Circular game winner
Backtracking|78|M|All subsets
Backtracking|90|M|Subsets with duplicates
Backtracking|46|M|Permutations
Backtracking|47|M|Unique permutations
Backtracking|39|M|Combination sum with reuse
Backtracking|40|M|Combination sum without reuse
Backtracking|17|M|Phone letter combinations
Backtracking|22|M|Generate valid parentheses
Backtracking|79|M|Word search
Backtracking|51|H|N-Queens
Divide and Conquer|108|E|Sorted array to balanced BST
Divide and Conquer|169|E|Majority element
Divide and Conquer|148|M|Sort linked list
Divide and Conquer|241|M|All results from parenthesized expression
Divide and Conquer|427|M|Build quad tree
Divide and Conquer|654|M|Maximum binary tree
Divide and Conquer|932|M|Beautiful array
Divide and Conquer|395|M|Substring with K repeating characters
Divide and Conquer|23|H|Merge K sorted lists
Divide and Conquer|493|H|Count reverse pairs
OOP / Design|1603|E|Parking system
OOP / Design|705|E|HashSet
OOP / Design|706|E|HashMap
OOP / Design|707|M|Design linked list
OOP / Design|1472|M|Browser history
OOP / Design|1396|M|Underground travel times
OOP / Design|380|M|Randomized set
OOP / Design|146|M|LRU cache
OOP / Design|355|M|Simple Twitter
OOP / Design|460|H|LFU cache
Linked Lists|206|E|Reverse linked list
Linked Lists|21|E|Merge two sorted lists
Linked Lists|141|E|Detect cycle
Linked Lists|876|E|Middle node
Linked Lists|234|E|Palindrome linked list
Linked Lists|19|M|Remove Nth node from end
Linked Lists|2|M|Add two numbers
Linked Lists|142|M|Find cycle start
Linked Lists|138|M|Copy random list
Linked Lists|25|H|Reverse nodes in K groups
Stacks|20|E|Valid parentheses
Stacks|496|E|Next greater element
Stacks|155|M|Min stack
Stacks|150|M|Evaluate reverse Polish notation
Stacks|739|M|Daily temperatures
Stacks|901|M|Stock span
Stacks|853|M|Car fleets
Stacks|735|M|Asteroid collision
Stacks|84|H|Largest histogram rectangle
Stacks|224|H|Basic calculator
Queues|232|E|Queue using stacks
Queues|225|E|Stack using queues
Queues|933|E|Recent calls
Queues|1700|E|Students unable to eat lunch
Queues|2073|E|Time needed to buy tickets
Queues|622|M|Circular queue
Queues|641|M|Circular deque
Queues|649|M|Dota2 senate
Queues|239|H|Sliding window maximum
Queues|862|H|Shortest subarray with sum at least K
Binary Trees|104|E|Maximum depth
Binary Trees|226|E|Invert tree
Binary Trees|100|E|Same tree
Binary Trees|101|E|Symmetric tree
Binary Trees|94|E|Inorder traversal
Binary Trees|543|E|Diameter of binary tree
Binary Trees|102|M|Level order traversal
Binary Trees|236|M|Lowest common ancestor
Binary Trees|105|M|Build from preorder and inorder
Binary Trees|124|H|Maximum path sum
BST|700|E|Search BST
BST|938|E|Range sum
BST|653|E|Pair with target sum
BST|530|E|Minimum value difference
BST|701|M|Insert into BST
BST|450|M|Delete from BST
BST|98|M|Validate BST
BST|230|M|Kth smallest
BST|235|M|Lowest common ancestor
BST|99|M|Recover swapped nodes
Heaps|703|E|Kth largest in a stream
Heaps|1046|E|Last stone weight
Heaps|215|M|Kth largest in array
Heaps|347|M|Top K frequent elements
Heaps|973|M|K closest points
Heaps|621|M|Task scheduler
Heaps|767|M|Rearrange so neighbors differ
Heaps|373|M|K smallest pair sums
Heaps|295|H|Running median
Heaps|632|H|Smallest range covering K lists
Hashing|217|E|Contains duplicate
Hashing|219|E|Contains nearby duplicate
Hashing|383|E|Ransom note
Hashing|205|E|Isomorphic strings
Hashing|128|M|Longest consecutive sequence
Hashing|560|M|Subarray sum equals K
Hashing|525|M|Equal 0s and 1s
Hashing|454|M|4Sum II
Hashing|974|M|Subarray sums divisible by K
Hashing|36|M|Valid Sudoku
Tries|208|M|Implement trie
Tries|211|M|Wildcard word search
Tries|648|M|Replace words
Tries|677|M|Prefix value sums
Tries|720|M|Longest buildable word
Tries|1268|M|Search suggestions
Tries|421|M|Maximum XOR
Tries|212|H|Find many words in grid
Tries|745|H|Prefix and suffix search
Tries|336|H|Palindrome pairs
Graphs: BFS/DFS|1971|E|Path exists
Graphs: BFS/DFS|733|E|Flood fill
Graphs: BFS/DFS|200|M|Number of islands
Graphs: BFS/DFS|695|M|Max area of island
Graphs: BFS/DFS|133|M|Clone graph
Graphs: BFS/DFS|994|M|Rotting oranges
Graphs: BFS/DFS|542|M|Nearest zero
Graphs: BFS/DFS|130|M|Surrounded regions
Graphs: BFS/DFS|417|M|Pacific Atlantic water flow
Graphs: BFS/DFS|127|H|Word ladder
Topological Sort|207|M|Course schedule
Topological Sort|210|M|Course order
Topological Sort|310|M|Minimum height trees
Topological Sort|802|M|Eventual safe nodes
Topological Sort|1462|M|Prerequisite queries
Topological Sort|2115|M|Recipes from supplies
Topological Sort|851|M|Loud and rich
Topological Sort|1203|H|Sort items by groups
Topological Sort|2050|H|Minimum time to complete courses
Topological Sort|2392|H|Build matrix with conditions
Union Find|547|M|Number of provinces
Union Find|684|M|Redundant connection
Union Find|721|M|Accounts merge
Union Find|947|M|Most stones removed
Union Find|990|M|Satisfiability of equations
Union Find|1319|M|Network connections
Union Find|959|M|Regions cut by slashes
Union Find|685|H|Redundant directed connection
Union Find|839|H|Similar string groups
Union Find|827|H|Making a large island
Shortest Paths|743|M|Network delay
Shortest Paths|787|M|Cheapest flight with K stops
Shortest Paths|1631|M|Minimum effort path
Shortest Paths|1514|M|Maximum probability path
Shortest Paths|1334|M|City with fewest reachable neighbors
Shortest Paths|1976|M|Count shortest routes
Shortest Paths|1091|M|Shortest path in binary matrix
Shortest Paths|778|H|Swim in rising water
Shortest Paths|2290|H|Minimum obstacles to remove
Shortest Paths|2642|H|Design graph shortest path calculator
Greedy|455|E|Assign cookies
Greedy|860|E|Lemonade change
Greedy|1005|E|Maximize sum after negations
Greedy|55|M|Jump game
Greedy|45|M|Jump game II
Greedy|134|M|Gas station
Greedy|435|M|Non-overlapping intervals
Greedy|452|M|Minimum arrows to burst balloons
Greedy|763|M|Partition labels
Greedy|135|H|Candy
Dynamic Programming|70|E|Climbing stairs
Dynamic Programming|198|M|House robber
Dynamic Programming|322|M|Coin change
Dynamic Programming|300|M|Longest increasing subsequence
Dynamic Programming|62|M|Unique paths
Dynamic Programming|416|M|Partition equal subset sum
Dynamic Programming|1143|M|Longest common subsequence
Dynamic Programming|139|M|Word break
Dynamic Programming|72|M|Edit distance
Dynamic Programming|312|H|Burst balloons
Segment Trees|307|M|Range sum query with updates
Segment Trees|315|H|Count smaller after self
Segment Trees|218|H|Skyline problem
Segment Trees|699|H|Falling squares
Segment Trees|715|H|Range module
Segment Trees|732|H|My calendar III
Segment Trees|2407|H|Longest increasing subsequence II
Segment Trees|2286|H|Booking concert seats
Segment Trees|2213|H|Longest repeating character after updates
Segment Trees|2179|H|Count good triplets`;
const PRACTICE_PROBLEMS = PRACTICE_RAW.trim().split(/\r?\n/).map(line => {
  const [topic, number, code, ...context] = line.split('|');
  return { topic, number, difficulty: ({E:'Easy',M:'Medium',H:'Hard'})[code], context: context.join('|') };
});
const PRACTICE_TOPICS = [...new Set(PRACTICE_PROBLEMS.map(problem => problem.topic))];

const PRACTICE_LEETCODE_SLUGS = {
  "118": "pascals-triangle",
  "119": "pascals-triangle-ii",
  "6": "zigzag-conversion",
  "1": "two-sum",
  "26": "remove-duplicates-from-sorted-array",
  "27": "remove-element",
  "283": "move-zeroes",
  "121": "best-time-to-buy-and-sell-stock",
  "53": "maximum-subarray",
  "238": "product-of-array-except-self",
  "189": "rotate-array",
  "15": "3sum",
  "41": "first-missing-positive",
  "1672": "richest-customer-wealth",
  "867": "transpose-matrix",
  "566": "reshape-the-matrix",
  "1572": "matrix-diagonal-sum",
  "48": "rotate-image",
  "54": "spiral-matrix",
  "59": "spiral-matrix-ii",
  "73": "set-matrix-zeroes",
  "74": "search-a-2d-matrix",
  "240": "search-a-2d-matrix-ii",
  "88": "merge-sorted-array",
  "977": "squares-of-a-sorted-array",
  "905": "sort-array-by-parity",
  "1122": "relative-sort-array",
  "912": "sort-an-array",
  "75": "sort-colors",
  "56": "merge-intervals",
  "179": "largest-number",
  "147": "insertion-sort-list",
  "164": "maximum-gap",
  "704": "binary-search",
  "35": "search-insert-position",
  "278": "first-bad-version",
  "69": "sqrtx",
  "34": "find-first-and-last-position-of-element-in-sorted-array",
  "33": "search-in-rotated-sorted-array",
  "153": "find-minimum-in-rotated-sorted-array",
  "162": "find-peak-element",
  "875": "koko-eating-bananas",
  "4": "median-of-two-sorted-arrays",
  "125": "valid-palindrome",
  "242": "valid-anagram",
  "14": "longest-common-prefix",
  "28": "find-the-index-of-the-first-occurrence-in-a-string",
  "3": "longest-substring-without-repeating-characters",
  "49": "group-anagrams",
  "5": "longest-palindromic-substring",
  "151": "reverse-words-in-a-string",
  "443": "string-compression",
  "76": "minimum-window-substring",
  "349": "intersection-of-two-arrays",
  "350": "intersection-of-two-arrays-ii",
  "387": "first-unique-character-in-a-string",
  "1656": "design-an-ordered-stream",
  "451": "sort-characters-by-frequency",
  "692": "top-k-frequent-words",
  "729": "my-calendar-i",
  "846": "hand-of-straights",
  "981": "time-based-key-value-store",
  "2336": "smallest-number-in-infinite-set",
  "136": "single-number",
  "191": "number-of-1-bits",
  "231": "power-of-two",
  "338": "counting-bits",
  "268": "missing-number",
  "190": "reverse-bits",
  "371": "sum-of-two-integers",
  "137": "single-number-ii",
  "201": "bitwise-and-of-numbers-range",
  "260": "single-number-iii",
  "509": "fibonacci-number",
  "326": "power-of-three",
  "342": "power-of-four",
  "344": "reverse-string",
  "50": "powx-n",
  "779": "k-th-symbol-in-grammar",
  "24": "swap-nodes-in-pairs",
  "394": "decode-string",
  "390": "elimination-game",
  "1823": "find-the-winner-of-the-circular-game",
  "78": "subsets",
  "90": "subsets-ii",
  "46": "permutations",
  "47": "permutations-ii",
  "39": "combination-sum",
  "40": "combination-sum-ii",
  "17": "letter-combinations-of-a-phone-number",
  "22": "generate-parentheses",
  "79": "word-search",
  "51": "n-queens",
  "108": "convert-sorted-array-to-binary-search-tree",
  "169": "majority-element",
  "148": "sort-list",
  "241": "different-ways-to-add-parentheses",
  "427": "construct-quad-tree",
  "654": "maximum-binary-tree",
  "932": "beautiful-array",
  "395": "longest-substring-with-at-least-k-repeating-characters",
  "23": "merge-k-sorted-lists",
  "493": "reverse-pairs",
  "1603": "design-parking-system",
  "705": "design-hashset",
  "706": "design-hashmap",
  "707": "design-linked-list",
  "1472": "design-browser-history",
  "1396": "design-underground-system",
  "380": "insert-delete-getrandom-o1",
  "146": "lru-cache",
  "355": "design-twitter",
  "460": "lfu-cache",
  "206": "reverse-linked-list",
  "21": "merge-two-sorted-lists",
  "141": "linked-list-cycle",
  "876": "middle-of-the-linked-list",
  "234": "palindrome-linked-list",
  "19": "remove-nth-node-from-end-of-list",
  "2": "add-two-numbers",
  "142": "linked-list-cycle-ii",
  "138": "copy-list-with-random-pointer",
  "25": "reverse-nodes-in-k-group",
  "20": "valid-parentheses",
  "496": "next-greater-element-i",
  "155": "min-stack",
  "150": "evaluate-reverse-polish-notation",
  "739": "daily-temperatures",
  "901": "online-stock-span",
  "853": "car-fleet",
  "735": "asteroid-collision",
  "84": "largest-rectangle-in-histogram",
  "224": "basic-calculator",
  "232": "implement-queue-using-stacks",
  "225": "implement-stack-using-queues",
  "933": "number-of-recent-calls",
  "1700": "number-of-students-unable-to-eat-lunch",
  "2073": "time-needed-to-buy-tickets",
  "622": "design-circular-queue",
  "641": "design-circular-deque",
  "649": "dota2-senate",
  "239": "sliding-window-maximum",
  "862": "shortest-subarray-with-sum-at-least-k",
  "104": "maximum-depth-of-binary-tree",
  "226": "invert-binary-tree",
  "100": "same-tree",
  "101": "symmetric-tree",
  "94": "binary-tree-inorder-traversal",
  "543": "diameter-of-binary-tree",
  "102": "binary-tree-level-order-traversal",
  "236": "lowest-common-ancestor-of-a-binary-tree",
  "105": "construct-binary-tree-from-preorder-and-inorder-traversal",
  "124": "binary-tree-maximum-path-sum",
  "700": "search-in-a-binary-search-tree",
  "938": "range-sum-of-bst",
  "653": "two-sum-iv-input-is-a-bst",
  "530": "minimum-absolute-difference-in-bst",
  "701": "insert-into-a-binary-search-tree",
  "450": "delete-node-in-a-bst",
  "98": "validate-binary-search-tree",
  "230": "kth-smallest-element-in-a-bst",
  "235": "lowest-common-ancestor-of-a-binary-search-tree",
  "99": "recover-binary-search-tree",
  "703": "kth-largest-element-in-a-stream",
  "1046": "last-stone-weight",
  "215": "kth-largest-element-in-an-array",
  "347": "top-k-frequent-elements",
  "973": "k-closest-points-to-origin",
  "621": "task-scheduler",
  "767": "reorganize-string",
  "373": "find-k-pairs-with-smallest-sums",
  "295": "find-median-from-data-stream",
  "632": "smallest-range-covering-elements-from-k-lists",
  "217": "contains-duplicate",
  "219": "contains-duplicate-ii",
  "383": "ransom-note",
  "205": "isomorphic-strings",
  "128": "longest-consecutive-sequence",
  "560": "subarray-sum-equals-k",
  "525": "contiguous-array",
  "454": "4sum-ii",
  "974": "subarray-sums-divisible-by-k",
  "36": "valid-sudoku",
  "208": "implement-trie-prefix-tree",
  "211": "design-add-and-search-words-data-structure",
  "648": "replace-words",
  "677": "map-sum-pairs",
  "720": "longest-word-in-dictionary",
  "1268": "search-suggestions-system",
  "421": "maximum-xor-of-two-numbers-in-an-array",
  "212": "word-search-ii",
  "745": "prefix-and-suffix-search",
  "336": "palindrome-pairs",
  "1971": "find-if-path-exists-in-graph",
  "733": "flood-fill",
  "200": "number-of-islands",
  "695": "max-area-of-island",
  "133": "clone-graph",
  "994": "rotting-oranges",
  "542": "01-matrix",
  "130": "surrounded-regions",
  "417": "pacific-atlantic-water-flow",
  "127": "word-ladder",
  "207": "course-schedule",
  "210": "course-schedule-ii",
  "310": "minimum-height-trees",
  "802": "find-eventual-safe-states",
  "1462": "course-schedule-iv",
  "2115": "find-all-possible-recipes-from-given-supplies",
  "851": "loud-and-rich",
  "1203": "sort-items-by-groups-respecting-dependencies",
  "2050": "parallel-courses-iii",
  "2392": "build-a-matrix-with-conditions",
  "547": "number-of-provinces",
  "684": "redundant-connection",
  "721": "accounts-merge",
  "947": "most-stones-removed-with-same-row-or-column",
  "990": "satisfiability-of-equality-equations",
  "1319": "number-of-operations-to-make-network-connected",
  "959": "regions-cut-by-slashes",
  "685": "redundant-connection-ii",
  "839": "similar-string-groups",
  "827": "making-a-large-island",
  "743": "network-delay-time",
  "787": "cheapest-flights-within-k-stops",
  "1631": "path-with-minimum-effort",
  "1514": "path-with-maximum-probability",
  "1334": "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance",
  "1976": "number-of-ways-to-arrive-at-destination",
  "1091": "shortest-path-in-binary-matrix",
  "778": "swim-in-rising-water",
  "2290": "minimum-obstacle-removal-to-reach-corner",
  "2642": "design-graph-with-shortest-path-calculator",
  "455": "assign-cookies",
  "860": "lemonade-change",
  "1005": "maximize-sum-of-array-after-k-negations",
  "55": "jump-game",
  "45": "jump-game-ii",
  "134": "gas-station",
  "435": "non-overlapping-intervals",
  "452": "minimum-number-of-arrows-to-burst-balloons",
  "763": "partition-labels",
  "135": "candy",
  "70": "climbing-stairs",
  "198": "house-robber",
  "322": "coin-change",
  "300": "longest-increasing-subsequence",
  "62": "unique-paths",
  "416": "partition-equal-subset-sum",
  "1143": "longest-common-subsequence",
  "139": "word-break",
  "72": "edit-distance",
  "312": "burst-balloons",
  "307": "range-sum-query-mutable",
  "315": "count-of-smaller-numbers-after-self",
  "218": "the-skyline-problem",
  "699": "falling-squares",
  "715": "range-module",
  "732": "my-calendar-iii",
  "2407": "longest-increasing-subsequence-ii",
  "2286": "booking-concert-tickets-in-groups",
  "2213": "longest-substring-of-one-repeating-character",
  "2179": "count-good-triplets-in-an-array"
};

const PEOPLE = ['Samarth', 'Ankita'];
const MORNING = ['M1', 'M2', 'M3'];
const EVENING = ['E1', 'E2', 'E3', 'E4'];
const SLOT_TIMES = {
  M1: '9:00 AM – 11:00 AM',
  M2: '10:00 AM – 12:00 PM',
  M3: '11:00 AM – 1:00 PM',
  E1: '5:00 PM – 7:00 PM',
  E2: '7:00 PM – 9:00 PM',
  E3: '9:00 PM – 11:00 PM',
  E4: '3:00 PM – 5:00 PM'
};
const ROADMAP = [
  ['Week 1', 'Flowcharts, variables, conditionals, loops, patterns, functions'],
  ['Week 2', 'Arrays, 2D arrays'],
  ['Week 3', 'Sorting, time and space complexity, binary search'],
  ['Week 4', 'Strings, Java Collections'],
  ['Week 5', 'Bit manipulation, recursion basics'],
  ['Week 6', 'Backtracking'],
  ['Week 7', 'Divide and conquer, OOP'],
  ['Week 8', 'Linked lists'],
  ['Week 9', 'Stacks, queues'],
  ['Week 10', 'Binary trees, BST (part 1)'],
  ['Week 11', 'Binary trees, BST (part 2)'],
  ['Week 12', 'Heaps, hashing'],
  ['Week 13', 'Tries, graphs (BFS/DFS)'],
  ['Week 14', 'Graphs (topological sort, union find, shortest paths)'],
  ['Week 15', 'Greedy'],
  ['Week 16', 'Dynamic programming (part 1)'],
  ['Week 17', 'Dynamic programming (part 2), segment trees if time remains']
];
const pad = n => String(n).padStart(2, '0');
const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseDate = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y,m-1,d); };
const addDays = (d,n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const startOfWeek = d => { const x = new Date(d); x.setHours(0,0,0,0); x.setDate(x.getDate()-((x.getDay()+6)%7)); return x; };
const prettyDate = s => parseDate(s).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});
const hoursFor = row => (row.slots || []).reduce((total,slot)=>total+(slot==='C1'?1:2),0);

function getStats(rows, person, today) {
  const mine = rows.filter(r => r.person === person);
  const monday = dateKey(startOfWeek(today));
  const sunday = dateKey(addDays(startOfWeek(today),6));
  const weekRows = mine.filter(r => r.study_date >= monday && r.study_date <= sunday);
  const days = new Set(weekRows.map(r => r.study_date));
  let streak = 0;
  let cursor = new Date(today);
  const todayKey = dateKey(today);
  if (!mine.some(r => r.study_date === todayKey)) cursor = addDays(cursor,-1);
  const loggedDates = new Set(mine.map(r => r.study_date));
  while (loggedDates.has(dateKey(cursor))) { streak++; cursor = addDays(cursor,-1); }
  const todayRows = mine.filter(r => r.study_date === dateKey(today));
  return {
    today: todayRows.reduce((s,r)=>s+hoursFor(r),0),
    week: weekRows.reduce((s,r)=>s+hoursFor(r),0),
    days: days.size,
    streak
  };
}
function makeChartData(rows, days, today) {
  return Array.from({length:days},(_,i)=>{
    const d = addDays(today, i-(days-1));
    const key = dateKey(d);
    const dayRows = rows.filter(r=>r.study_date===key);
    return {
      date: d.toLocaleDateString(undefined,{month:'short',day:'numeric'}),
      Samarth: dayRows.filter(r=>r.person==='Samarth').reduce((s,r)=>s+hoursFor(r),0),
      Ankita: dayRows.filter(r=>r.person==='Ankita').reduce((s,r)=>s+hoursFor(r),0)
    };
  });
}
function makeWeekChartData(rows, today) {
  const monday = startOfWeek(today);
  return Array.from({length:7},(_,i)=>{
    const d = addDays(monday,i);
    const key = dateKey(d);
    const dayRows = rows.filter(r=>r.study_date===key);
    return {
      date: d.toLocaleDateString(undefined,{weekday:'short'}),
      Samarth: dayRows.filter(r=>r.person==='Samarth').reduce((s,r)=>s+hoursFor(r),0),
      Ankita: dayRows.filter(r=>r.person==='Ankita').reduce((s,r)=>s+hoursFor(r),0)
    };
  });
}
function downloadMonthlyReport(rows, today, person, practiceSolved = []) {
  if (!person) return;
  const ownRows = rows.filter(r => r.person === person);
  const year=today.getFullYear(), month=today.getMonth(), days=today.getDate();
  const monthStart=new Date(year,month,1), monthDays=new Date(year,month+1,0).getDate();
  const monthRows=ownRows.filter(r=>{const d=parseDate(r.study_date);return d.getFullYear()===year&&d.getMonth()===month&&d<=today;});
  const active=new Set(monthRows.map(r=>r.study_date)).size;
  const hours=monthRows.reduce((n,r)=>n+hoursFor(r),0), stats=getStats(ownRows,person,today);
  const topics={};
  monthRows.forEach(r=>{const k=r.topic||'Unspecified';if(!topics[k])topics[k]={sessions:0,hours:0,last:r.study_date};topics[k].sessions++;topics[k].hours+=hoursFor(r);if(r.study_date>topics[k].last)topics[k].last=r.study_date;});
  const topicRows=Object.entries(topics).sort((a,b)=>b[1].hours-a[1].hours);
  const pdf=new jsPDF({orientation:'portrait',unit:'mm',format:'a4'}), W=pdf.internal.pageSize.getWidth(), H=pdf.internal.pageSize.getHeight();
  const bg=[15,23,42], card=[30,41,59], line=[57,72,91], white=[239,245,250], muted=[157,173,190], cyan=[65,190,230], green=[24,183,139];
  const paint=()=>{pdf.setFillColor(...bg);pdf.rect(0,0,W,H,'F');};
  const box=(x,y,w,h)=>{pdf.setFillColor(...card);pdf.setDrawColor(...line);pdf.roundedRect(x,y,w,h,3,3,'FD');};
  const txt=(s,x,y,size=8,color=white,bold=false)=>{pdf.setFont('helvetica',bold?'bold':'normal');pdf.setFontSize(size);pdf.setTextColor(...color);pdf.text(Array.isArray(s)?s:String(s),x,y);};
  const foot=()=>{pdf.setDrawColor(...line);pdf.line(10,H-12,W-10,H-12);txt('PERSONAL REPORT  •  '+person.toUpperCase()+'  •  DAILY DSA TRACKER',10,H-7,6,muted);};
  const monthName=today.toLocaleDateString(undefined,{month:'long',year:'numeric'}).toUpperCase();
  paint();
  txt('DAILY DSA TRACKER: MONTHLY REPORT',10,18,16,white,true);
  txt(monthName+'  •  PERSONAL PROGRESS & CONSISTENCY OVERVIEW',10,25,8,muted);
  pdf.setFillColor(42,62,82);pdf.roundedRect(10,30,W-20,8,2,2,'F');
  txt(person.toUpperCase()+'  •  PERSONAL REPORT',W/2,35.3,7,white,true);
  const cw=(W-29)/2;
  const metric=(x,y,k,v,d)=>{box(x,y,cw,27);txt(k.toUpperCase(),x+4,y+7,6,muted,true);txt(v,x+4,y+18,17,cyan,true);txt(d,x+4,y+23,6,muted);};
  metric(10,44,'Consistency',Math.round(active/Math.max(days,1)*100)+'%',active+'/'+days+' days active');
  metric(19+cw,44,'Study hours',hours+' hrs',(active?(hours/active).toFixed(1):'0.0')+' hrs per active day');
  metric(10,75,'Sessions',monthRows.length,'Sessions logged this month');
  metric(19+cw,75,'Current streak',stats.streak+' days','Consecutive logged days');
  box(10,109,W-20,76);txt('MONTHLY ACTIVITY HEATMAP  •  '+monthName,14,117,9,white,true);
  const gx=14,gy=127,gap=1.5,cellW=(W-28-gap*6)/7,cellH=7.2;
  ['MON','TUE','WED','THU','FRI','SAT','SUN'].forEach((d,i)=>txt(d,gx+i*(cellW+gap)+cellW/2,124,5.5,muted));
  const offset=(monthStart.getDay()+6)%7;
  for(let day=1;day<=monthDays;day++){
    const idx=offset+day-1,col=idx%7,row=Math.floor(idx/7),key=dateKey(new Date(year,month,day));
    const h=monthRows.filter(r=>r.study_date===key).reduce((n,r)=>n+hoursFor(r),0);
    const color=h===0?[38,52,70]:h<=2?[29,104,101]:h<=4?[20,151,125]:green;
    const x=gx+col*(cellW+gap),y=gy+row*(cellH+1.1);
    pdf.setFillColor(...color);pdf.roundedRect(x,y,cellW,cellH,1,1,'F');txt(day,x+cellW/2,y+4.8,6.5,white,false);
  }
  txt('Cell intensity represents your logged study hours per day.',14,181,5.7,muted);
  const tableY=192, tableH=Math.max(43,18+topicRows.length*8);
  box(10,tableY,W-20,tableH);txt('TOPIC BREAKDOWN & STUDY DISTRIBUTION',14,tableY+8,9,white,true);
  txt('TOPIC',14,tableY+16,5.8,muted,true);txt('SESSIONS',105,tableY+16,5.8,muted,true);txt('HOURS',137,tableY+16,5.8,muted,true);txt('LAST STUDIED',164,tableY+16,5.8,muted,true);
  pdf.setDrawColor(...line);pdf.line(14,tableY+18,W-14,tableY+18);
  let ty=tableY+25;
  if(!topicRows.length)txt('No study sessions logged this month.',14,ty,7,muted);
  topicRows.forEach(([name,v])=>{
    if(ty>H-18){foot();pdf.addPage();paint();ty=18;txt('TOPIC BREAKDOWN  •  CONTINUED',14,ty,10,white,true);ty+=10;}
    const lines=pdf.splitTextToSize(name,86);txt(lines.slice(0,2),14,ty,7,white);txt(v.sessions,105,ty,7,muted);txt(v.hours+' hrs',137,ty,7,cyan);txt(parseDate(v.last).toLocaleDateString(undefined,{day:'2-digit',month:'short'}),164,ty,6.5,muted);ty+=Math.max(8,lines.slice(0,2).length*3.5);
  });
  foot();
  pdf.addPage();paint();txt('STUDY LOG & PERSONAL NOTES',10,18,15,white,true);txt(monthName+'  •  '+person+'  •  '+monthRows.length+' sessions',10,25,8,muted);
  let y=36;
  [...monthRows].sort((a,b)=>b.study_date.localeCompare(a.study_date)).forEach(r=>{
    const note=(r.notes||'').trim(), lines=note?pdf.splitTextToSize(note,W-40):[], h=note?Math.max(25,19+Math.min(lines.length,5)*3.5):21;
    if(y+h>H-18){foot();pdf.addPage();paint();y=18;txt('STUDY LOG  •  CONTINUED',10,y,12,white,true);y+=12;}
    box(10,y,W-20,h);txt(parseDate(r.study_date).toLocaleDateString(undefined,{day:'2-digit',month:'short'})+'  •  '+(r.topic||'Unspecified topic'),14,y+8,8,white,true);
    txt(hoursFor(r)+' hrs  •  '+(r.slots||[]).join(', '),14,y+14,6.5,cyan);
    if(lines.length)txt(lines.slice(0,5),14,y+20,6.5,muted);
    y+=h+3;
  });
  foot();

  // Practice Arena progress is shared, while the monthly question list is personal.
  const practiceTotal = PRACTICE_PROBLEMS.length;
  const solvedCounts = Object.fromEntries(PEOPLE.map(name=>[
    name, practiceSolved.filter(item=>item.person===name).length
  ]));
  const monthSolved = practiceSolved
    .filter(item=>{
      if(item.person!==person || !item.solved_at) return false;
      const solvedDate=new Date(item.solved_at);
      return !Number.isNaN(solvedDate.getTime()) &&
        solvedDate.getFullYear()===year && solvedDate.getMonth()===month && solvedDate<=today;
    })
    .sort((a,b)=>new Date(b.solved_at)-new Date(a.solved_at));
  const problemByNumber = new Map(PRACTICE_PROBLEMS.map(problem=>[String(problem.number),problem]));
  pdf.addPage();paint();
  txt('PRACTICE ARENA',10,18,15,white,true);
  txt(monthName+'  •  SHARED QUESTION-SOLVING PROGRESS',10,25,8,muted);
  const progressY=34, progressGap=8, progressW=(W-20-progressGap)/2;
  PEOPLE.forEach((name,index)=>{
    const x=10+index*(progressW+progressGap), count=solvedCounts[name];
    box(x,progressY,progressW,34);
    const accent=name==='Samarth'?[201,154,78]:[141,169,196];
    txt(name.toUpperCase(),x+4,progressY+8,7,accent,true);
    txt(count+' / '+practiceTotal+' solved',x+4,progressY+17,9,white,true);
    pdf.setFillColor(48,63,82);pdf.roundedRect(x+4,progressY+23,progressW-8,4,2,2,'F');
    const fillW=(progressW-8)*(practiceTotal?Math.min(1,count/practiceTotal):0);
    if(fillW>0){pdf.setFillColor(...accent);pdf.roundedRect(x+4,progressY+23,fillW,4,2,2,'F');}
    txt(Math.round((practiceTotal?count/practiceTotal:0)*100)+'% complete',x+4,progressY+31,5.8,muted);
  });
  const listTop=progressY+44;
  box(10,listTop,W-20,Math.max(32,Math.min(210,19+monthSolved.length*8)));
  txt('QUESTIONS SOLVED THIS MONTH  •  '+person.toUpperCase(),14,listTop+8,9,white,true);
  txt(monthSolved.length+' questions solved in '+monthName,14,listTop+14,6.5,muted);
  let qy=listTop+23;
  if(!monthSolved.length){
    txt('No Practice Arena questions marked as solved this month.',14,qy,7,muted);
  } else {
    monthSolved.forEach(item=>{
      const problem=problemByNumber.get(String(item.problem_number));
      const title=problem ? '#'+problem.number+'  '+problem.context : '#'+item.problem_number;
      const date=new Date(item.solved_at).toLocaleDateString(undefined,{day:'2-digit',month:'short'});
      if(qy>H-18){
        foot();pdf.addPage();paint();qy=18;
        txt('PRACTICE ARENA  •  MONTHLY SOLVED QUESTIONS (CONTINUED)',10,qy,10,white,true);qy+=12;
      }
      txt(title,14,qy,7,white,true);
      txt(date, W-14,qy,6.5,muted,false);
      pdf.setDrawColor(...line);pdf.line(14,qy+2,W-14,qy+2);
      qy+=8;
    });
  }
  foot();
  pdf.save('DSA-monthly-report-'+person.toLowerCase()+'-'+dateKey(today)+'.pdf');
}
function overlapMessage(slots) {
  if (slots.includes('M1') && slots.includes('M2')) return 'M1 and M2 overlap from 10:00–11:00 AM.';
  if (slots.includes('M2') && slots.includes('M3')) return 'M2 and M3 overlap from 11:00 AM–12:00 PM.';
  return '';
}
function getFocusedDaysDisplay(checkins,today) {
  const byDate=new Map(checkins.map(item=>[item.study_date,item.status]));
  const todayKey=dateKey(today);
  const latestDate=[...byDate.keys()].filter(day=>day<=todayKey).sort().at(-1);
  if (!latestDate) return {count:0,icon:'🌿',mode:'focused'};
  const yesterdayKey=dateKey(addDays(today,-1));
  if (latestDate!==todayKey && latestDate!==yesterdayKey) return {count:0,icon:'🌿',mode:'focused'};
  const latestStatus=byDate.get(latestDate);
  let count=0;
  let cursor=new Date(`${latestDate}T12:00:00`);
  while (byDate.get(dateKey(cursor))===latestStatus) {
    count++;
    cursor=addDays(cursor,-1);
  }
  if (latestStatus==='unfocused') {
    if (count<2) return {count:0,icon:'🌿',mode:'focused'};
    return {count:count-1,icon:'🚨',mode:'unfocused'};
  }
  return {count,icon:'🌿',mode:'focused'};
}
function getWorkoutDaysDisplay(checkins,today) {
  const byDate=new Map(checkins.map(item=>[item.study_date,item.status]));
  const todayKey=dateKey(today), yesterdayKey=dateKey(addDays(today,-1));
  const latestDate=[...byDate.keys()].filter(day=>day<=todayKey).sort().at(-1);
  let count=0;
  if (latestDate && (latestDate===todayKey || latestDate===yesterdayKey) && byDate.get(latestDate)==='workout') {
    let cursor=new Date(`${latestDate}T12:00:00`);
    while (byDate.get(dateKey(cursor))==='workout') { count++; cursor=addDays(cursor,-1); }
  }
  const workoutDates=[...byDate.entries()].filter(([,status])=>status==='workout').map(([day])=>day).sort();
  const workoutSet=new Set(workoutDates);
  let run=0,best=0;
  for (const day of workoutDates) {
    run=workoutSet.has(dateKey(addDays(parseDate(day),-1)))?run+1:1;
    best=Math.max(best,run);
  }
  return {count,best};
}
function StatCard({name,stats,accent,focusedDays,workoutDays}) {
  return <section className="stat-card">
    <div className="stat-head"><span className={`avatar ${accent}`}>{name[0]}</span><strong>{name}</strong><span className="muted tiny">Personal stats</span></div>
    <div className="week-hours"><strong>{stats.today}</strong><span>hrs today</span></div>
    <div className="stat-grid stat-grid-four">
      <div><Clock3/><strong>{stats.week}h</strong><span>This week</span></div>
      <div><CalendarDays/><strong>{stats.days}</strong><span>Days logged this week</span></div>
      <div><span className="streak-emoji" role="img" aria-label="fire">🔥</span><strong>{stats.streak}</strong><span>Current streak</span></div>
      {name==='Samarth'&&<div><span className="focus-emoji" role="img" aria-label={focusedDays.mode==='unfocused'?'siren':'focused'}>{focusedDays.icon}</span><strong>{focusedDays.count}</strong><span>{focusedDays.mode==='unfocused'?'Unfocused days':'Focused days'}</span></div>}
      {name==='Ankita'&&<div className="workout-stat"><Dumbbell className="workout-emoji"/><strong>{workoutDays.count}<small className="workout-pb">PB {workoutDays.best}</small></strong><span>Workout days</span></div>}
    </div>
  </section>;
}

function LoginScreen({ onUnlock }) {
  const [profile,setProfile] = useState('Samarth');
  const [password,setPassword] = useState('');
  const [visible,setVisible] = useState(false);
  const [error,setError] = useState('');
  const passphrases = { Samarth:'samlovesankita', Ankita:'ankitalovessam' };
  function submit(e) {
    e.preventDefault();
    if (password !== passphrases[profile]) { setError('That passphrase doesn’t match this profile. Try again.'); return; }
    setError('');
    onUnlock(profile);
  }
  return <main className="login-screen">\n    <LoveSticker/>
    <header className="login-topbar"><div className="login-brand-mark"><Activity size={20}/></div><span>DSA STUDY TRACKER</span></header>
    <section className="login-card">
      <div className="login-profile">
        <span className={`login-avatar ${profile==='Samarth'?'samarth':'ankita'}`}>{profile[0]}</span>
        <strong>{profile}</strong>
        <button type="button" onClick={()=>{setProfile(profile==='Samarth'?'Ankita':'Samarth');setPassword('');setError('');}}>Switch profile <ArrowUpRight size={15}/></button>
      </div>
      <div className="login-heading"><h1>Welcome back, {profile}</h1><p>Enter your workspace passphrase to unlock</p></div>
      <form onSubmit={submit}>
        <label className="login-label" htmlFor="workspace-passphrase">WORKSPACE PASSphrase</label>
        <div className={`login-input-wrap ${error?'invalid':''}`}>
          <KeyRound size={18}/>
          <input id="workspace-passphrase" type={visible?'text':'password'} value={password} onChange={e=>{setPassword(e.target.value);setError('');}} placeholder="Enter passphrase" autoComplete="current-password" autoFocus/>
          <button type="button" aria-label={visible?'Hide passphrase':'Show passphrase'} onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button>
        </div>
        {error&&<p className="login-error">{error}</p>}
        <div className="login-options"><span className="login-private">Private shared workspace</span></div>
        <button className="login-submit" type="submit"><LockKeyhole size={16}/> Unlock dashboard</button>
      </form>
      <div className="login-footnote">Shared workspace · Frontend passphrase lock</div>
    </section>
  </main>;
}

const LOVE_STICKER_EXPIRES_AT = 1798484669000; // 2026-12-29 00:34:29 IST

function LoveSticker() {
  const [now,setNow] = useState(()=>Date.now());
  useEffect(()=>{
    const timer=window.setInterval(()=>setNow(Date.now()),1000);
    return ()=>window.clearInterval(timer);
  },[]);
  if (now >= LOVE_STICKER_EXPIRES_AT) return null;
  return <div role="status" aria-label="I love you" style={{
    position:'fixed',top:'18px',left:'50%',transform:'translateX(-50%)',zIndex:9999,
    pointerEvents:'none',padding:'15px 28px',borderRadius:'22px',
    border:'1px solid rgba(255,255,255,.42)',
    background:'linear-gradient(135deg,rgba(255,105,145,.96),rgba(205,45,100,.96))',
    boxShadow:'0 12px 42px rgba(160,25,75,.38),inset 0 1px 0 rgba(255,255,255,.35)',
    color:'#fff',fontFamily:'Manrope, sans-serif',fontSize:'clamp(20px,4vw,30px)',
    fontWeight:900,letterSpacing:'1.5px',textAlign:'center',whiteSpace:'nowrap',
    textShadow:'0 2px 8px rgba(80,0,30,.3)'
  }}>❤️ I LOVE YOU ❤️</div>;
}

export default function App() {
  const [quoteIndex,setQuoteIndex] = useState(0);
  const [practiceOpen,setPracticeOpen] = useState(false);
  const [practiceTopic,setPracticeTopic] = useState('Patterns');
  const [practiceDifficulty,setPracticeDifficulty] = useState('All');
  const [practiceSolved,setPracticeSolved] = useState([]);
  const [practiceSaving,setPracticeSaving] = useState(null);
  const [practiceError,setPracticeError] = useState('');
  const [wallpaper,setWallpaper] = useState(()=>localStorage.getItem('dsa_tracker_wallpaper') === 'triston' ? 'triston' : 'chicago');
  const [wallpaperReady,setWallpaperReady] = useState(false);
  useEffect(()=>{
    const wallpapers = [chicagoWallpaper,nightCityWallpaper];
    const wallpaperIds = ['chicago','triston'];
    const selectedIndex = wallpaperIds.indexOf(wallpaper);
    const selectedImage = wallpapers[selectedIndex < 0 ? 0 : selectedIndex];
    const nextImage = wallpapers[((selectedIndex < 0 ? 0 : selectedIndex) + 1) % wallpapers.length];
    const selectedUrl = `url("${selectedImage}")`;
    document.body.style.setProperty('--wallpaper-next',selectedUrl);
    localStorage.setItem('dsa_tracker_wallpaper',wallpaper);
    const preload = new window.Image();
    preload.src = nextImage;
    if (!wallpaperReady) {
      document.body.style.backgroundImage = selectedUrl;
      setWallpaperReady(true);
      return;
    }
    let frame = window.requestAnimationFrame(()=>document.body.classList.add('wallpaper-crossfading'));
    const timer = window.setTimeout(()=>{
      document.body.style.backgroundImage = selectedUrl;
      document.body.classList.remove('wallpaper-crossfading');
    },600);
    return ()=>{window.cancelAnimationFrame(frame);window.clearTimeout(timer);document.body.classList.remove('wallpaper-crossfading');};
  },[wallpaper,wallpaperReady]);
  function toggleWallpaper(){setWallpaper(current=>current==='chicago'?'triston':'chicago');}
  useEffect(()=>{
    const timer=setInterval(()=>setQuoteIndex(index=>(index+1)%DSA_QUOTES.length),5000);
    return ()=>clearInterval(timer);
  },[]);
  const [loginPerson,setLoginPerson] = useState(()=>sessionStorage.getItem('dsa_tracker_unlocked') || '');
  const [unlocked,setUnlocked] = useState(()=>Boolean(sessionStorage.getItem('dsa_tracker_unlocked')));
  useEffect(() => {
  document.body.classList.toggle('is-auth-locked', !unlocked);
  return () => document.body.classList.remove('is-auth-locked');
}, [unlocked]);

  function unlockDashboard(profile) {
    sessionStorage.setItem('dsa_tracker_unlocked',profile);
    setLoginPerson(profile);
    setPerson(profile);
    setUnlocked(true);
  }
  function lockDashboard() {
    sessionStorage.removeItem('dsa_tracker_unlocked');
    setLoginPerson('');
    setUnlocked(false);
  }
  const today = useMemo(()=>new Date(),[]);
  const [person,setPerson] = useState(()=>sessionStorage.getItem('dsa_tracker_unlocked') || 'Samarth');
  const [date,setDate] = useState(dateKey(today));
  const [slots,setSlots] = useState([]);
  const [topic,setTopic] = useState('');
  const [notes,setNotes] = useState('');
  const [customTopic,setCustomTopic] = useState('');
  const [rows,setRows] = useState([]);
  const [focusCheckins,setFocusCheckins] = useState([]);
  const [showFocusOptions,setShowFocusOptions] = useState(false);
  const [focusSaving,setFocusSaving] = useState(false);
  const [focusError,setFocusError] = useState('');
  const [workoutCheckins,setWorkoutCheckins] = useState([]);
  const [showWorkoutOptions,setShowWorkoutOptions] = useState(false);
  const [workoutSaving,setWorkoutSaving] = useState(false);
  const [workoutError,setWorkoutError] = useState('');
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');
  const [editing,setEditing] = useState(null);
  const [showSettings,setShowSettings] = useState(false);
  const [logWeekStart,setLogWeekStart] = useState(()=>startOfWeek(today));
  const [selectedLogDay,setSelectedLogDay] = useState('');
  const [showAllLogEntries,setShowAllLogEntries] = useState(false);
  const [saving,setSaving] = useState(false);
  const [messages,setMessages] = useState([]);
  const [messageDraft,setMessageDraft] = useState('');
  const [attachmentFile,setAttachmentFile] = useState(null);
  const attachmentInputRef = useRef(null);
  const [codeMode,setCodeMode] = useState(false);
  const [codeLanguage,setCodeLanguage] = useState('Python');
  const [chatLoading,setChatLoading] = useState(false);
  const [chatSending,setChatSending] = useState(false);
  const [chatError,setChatError] = useState('');
  const [chatOpen,setChatOpen] = useState(false);
  const [lastReadAt,setLastReadAt] = useState(()=>localStorage.getItem(`dsa_chat_last_read_${sessionStorage.getItem('dsa_tracker_unlocked') || 'Samarth'}`) || '');
  const otherPerson = loginPerson === 'Samarth' ? 'Ankita' : 'Samarth';
  const unreadMessages = messages.filter(message => message.sender !== loginPerson && (!lastReadAt || new Date(message.created_at).getTime() > new Date(lastReadAt).getTime()));
  function openChat() {
    setChatOpen(true);
    const readTime = new Date().toISOString();
    localStorage.setItem(`dsa_chat_last_read_${loginPerson}`, readTime);
    setLastReadAt(readTime);
  }

  async function loadRows() {
    if (!supabase) { setLoading(false); return; }
    setLoading(true);
    const {data,error} = await supabase.from('study_logs').select('*').order('study_date',{ascending:false}).order('created_at',{ascending:false});
    if (error) setError(error.message); else { setRows(data || []); setError(''); }
    setLoading(false);
  }
  async function loadFocusCheckins() {
    if (!supabase) return;
    const {data,error}=await supabase.from('focus_checkins').select('study_date,status').order('study_date',{ascending:true});
    if (error) setFocusError('Focused Days needs its Supabase table. Run focused-days-setup.sql in the SQL Editor.');
    else { setFocusCheckins(data||[]); setFocusError(''); }
  }
  async function saveFocusCheckin(status) {
    if (!supabase || loginPerson!=='Samarth' || focusSaving) return;
    setFocusSaving(true);
    setFocusError('');
    const {error}=await supabase.from('focus_checkins').upsert({study_date:dateKey(new Date()),status},{onConflict:'study_date'});
    if (error) setFocusError('Could not save today’s check-in. Check the Focused Days SQL setup.');
    else { await loadFocusCheckins(); setShowFocusOptions(false); }
    setFocusSaving(false);
  }
  async function loadWorkoutCheckins() {
    if (!supabase) return;
    const {data,error}=await supabase.from('workout_checkins').select('study_date,status').order('study_date',{ascending:true});
    if (error) setWorkoutError('Workout Days needs its Supabase table. Run workout-days-setup.sql in the SQL Editor.');
    else { setWorkoutCheckins(data||[]); setWorkoutError(''); }
  }
  async function saveWorkoutCheckin(status) {
    if (!supabase || loginPerson!=='Ankita' || workoutSaving) return;
    setWorkoutSaving(true);
    setWorkoutError('');
    const {error}=await supabase.from('workout_checkins').upsert({study_date:dateKey(new Date()),status},{onConflict:'study_date'});
    if (error) setWorkoutError('Could not save today’s workout check-in. Check the Workout Days SQL setup.');
    else { await loadWorkoutCheckins(); setShowWorkoutOptions(false); }
    setWorkoutSaving(false);
  }
  async function loadPracticeSolved() {
    if (!supabase) return;
    const {data,error} = await supabase.from('practice_solved').select('problem_number,person,solved_at');
    if (error) setPracticeError('Solved-question tracking is not set up yet. Run the Practice Arena SQL setup in Supabase.');
    else { setPracticeSolved(data || []); setPracticeError(''); }
  }
  const isPracticeSolved = (number,profile) => practiceSolved.some(item=>String(item.problem_number)===String(number) && item.person===profile);
  const practiceSamarthCount = practiceSolved.filter(item=>item.person==='Samarth').length;
  const practiceAnkitaCount = practiceSolved.filter(item=>item.person==='Ankita').length;
  async function togglePracticeSolved(problem) {
    if (!supabase || !loginPerson || practiceSaving!==null) return;
    setPracticeSaving(problem.number);
    setPracticeError('');
    const alreadySolved = isPracticeSolved(problem.number,loginPerson);
    const result = alreadySolved
      ? await supabase.from('practice_solved').delete().eq('problem_number',problem.number).eq('person',loginPerson)
      : await supabase.from('practice_solved').upsert({problem_number:problem.number,person:loginPerson},{onConflict:'person,problem_number'});
    if (result.error) setPracticeError('Could not update this question. Check the Practice Arena SQL setup and try again.');
    else await loadPracticeSolved();
    setPracticeSaving(null);
  }
  async function loadMessages() {
    if (!supabase || !loginPerson) return;
    setChatLoading(true);
    const {data,error} = await supabase.from('dsa_messages').select('*')
      .or(`and(sender.eq.${loginPerson},recipient.eq.${otherPerson}),and(sender.eq.${otherPerson},recipient.eq.${loginPerson})`)
      .order('created_at',{ascending:true});
    if (error) setChatError('Chat is not available yet. Check that the messaging SQL setup has been run.');
    else { setMessages(data || []); setChatError(''); }
    setChatLoading(false);
  }
  function selectChatPdf(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.pdf') || (file.type && file.type !== 'application/pdf')) {
      setChatError('Please choose a PDF file.');
      e.target.value = '';
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setChatError('PDFs must be 10 MB or smaller.');
      e.target.value = '';
      return;
    }
    setAttachmentFile(file);
    setChatError('');
  }
  async function sendMessage(e) {
    e.preventDefault();
    const body = messageDraft.trim();
    const fileToSend = attachmentFile;
    if (!supabase || (!body && !fileToSend) || chatSending) return;
    setChatSending(true);
    setChatError('');
    try {
      let attachment = {};
      if (fileToSend) {
        const safeName = fileToSend.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const filePath = `${loginPerson.toLowerCase()}/${Date.now()}-${safeName}`;
        const {error:uploadError} = await supabase.storage.from('dsa-chat-pdfs').upload(filePath, fileToSend, {
          contentType: 'application/pdf',
          upsert: false
        });
        if (uploadError) {
          setChatError('PDF upload failed. Run chat-pdf-setup.sql in the Supabase SQL Editor and try again.');
          return;
        }
        const {data:publicFile} = supabase.storage.from('dsa-chat-pdfs').getPublicUrl(filePath);
        attachment = {
          attachment_name: fileToSend.name,
          attachment_url: publicFile.publicUrl,
          attachment_size: fileToSend.size
        };
      }
      const {error} = await supabase.from('dsa_messages').insert({
        sender: loginPerson,
        recipient: otherPerson,
        body: body || `Shared a PDF: ${fileToSend.name}`,
        message_type: fileToSend ? 'file' : (codeMode ? 'code' : 'text'),
        code_language: !fileToSend && codeMode ? codeLanguage : null,
        ...attachment
      });
      if (error) {
        setChatError('Message could not be sent. Run chat-pdf-setup.sql in the Supabase SQL Editor.');
        return;
      }
      setMessageDraft('');
      setAttachmentFile(null);
      if (attachmentInputRef.current) attachmentInputRef.current.value = '';
      await loadMessages();
    } catch {
      setChatError('Something went wrong while sending. Please try again.');
    } finally {
      setChatSending(false);
    }
  }
  useEffect(()=>{ if (unlocked) loadMessages(); },[unlocked,loginPerson]);
  useEffect(()=>{ setLastReadAt(localStorage.getItem(`dsa_chat_last_read_${loginPerson}`) || ''); setChatOpen(false); },[loginPerson]);
  useEffect(()=>{
    if (!chatOpen || !messages.length) return;
    const latestIncoming = messages.filter(message=>message.sender!==loginPerson).reduce((latest,message)=>!latest || new Date(message.created_at)>new Date(latest)?message.created_at:latest,'');
    if (latestIncoming && new Date(latestIncoming)>new Date(lastReadAt || 0)) {
      const readTime = new Date().toISOString();
      localStorage.setItem(`dsa_chat_last_read_${loginPerson}`,readTime);
      setLastReadAt(readTime);
    }
  },[chatOpen,messages,loginPerson]);
  useEffect(()=>{ loadRows(); },[]);
  useEffect(()=>{ loadFocusCheckins(); loadWorkoutCheckins(); },[]);
  useEffect(()=>{
    if (!supabase) return;
    const channel=supabase.channel('focused-days-live')
      .on('postgres_changes',{event:'*',schema:'public',table:'focus_checkins'},()=>loadFocusCheckins())
      .subscribe();
    const workoutChannel=supabase.channel('workout-days-live')
      .on('postgres_changes',{event:'*',schema:'public',table:'workout_checkins'},()=>loadWorkoutCheckins())
      .subscribe();
    return ()=>{supabase.removeChannel(channel);supabase.removeChannel(workoutChannel);};
  },[]);
  useEffect(()=>{
    if (!unlocked || !supabase) return;
    loadPracticeSolved();
    const channel = supabase.channel('practice-solved-live')
      .on('postgres_changes',{event:'*',schema:'public',table:'practice_solved'},()=>loadPracticeSolved())
      .subscribe();
    return ()=>{ supabase.removeChannel(channel); };
  },[unlocked]);
  useEffect(()=>{
    if (!supabase) return;
    const channel = supabase.channel('study-logs-live')
      .on('postgres_changes',{event:'*',schema:'public',table:'study_logs'},()=>loadRows())
      .subscribe();
    return ()=>{ supabase.removeChannel(channel); };
  },[]);
  useEffect(()=>{
    if (!supabase || !unlocked) return;
    const channel = supabase.channel('dsa-messages-live')
      .on('postgres_changes',{event:'*',schema:'public',table:'dsa_messages'},()=>loadMessages())
      .subscribe();
    return ()=>{ supabase.removeChannel(channel); };
  },[unlocked,loginPerson]);
  const chosenTopic = customTopic.trim() || topic.trim();
  const conflict = overlapMessage(slots);
  const stats = useMemo(()=>Object.fromEntries(PEOPLE.map(p=>[p,getStats(rows,p,today)])),[rows,today]);
  const focusedDays = useMemo(()=>getFocusedDaysDisplay(focusCheckins,new Date()),[focusCheckins]);
  const todayFocusStatus = focusCheckins.find(item=>item.study_date===dateKey(new Date()))?.status || '';
  const workoutDays = useMemo(()=>getWorkoutDaysDisplay(workoutCheckins,new Date()),[workoutCheckins]);
  const todayWorkoutStatus = workoutCheckins.find(item=>item.study_date===dateKey(new Date()))?.status || '';
  const weekChart = useMemo(()=>makeWeekChartData(rows,today),[rows,today]);
  const topics = ROADMAP.map(([week,name])=>({label:`${week} · ${name}`,value:name}));

  function toggleSlot(slot) { setSlots(old=>old.includes(slot)?old.filter(s=>s!==slot):[...old,slot]); }
  function resetForm() { setSlots([]); setTopic(''); setCustomTopic(''); setNotes(''); setEditing(null); }
  function startEdit(row) {
    if (!loginPerson || row.person !== loginPerson) return;
    setEditing(row.id); setPerson(loginPerson); setDate(row.study_date);
    setSlots(row.slots || []); setTopic(row.topic); setCustomTopic(''); setNotes(row.notes || '');
    window.scrollTo({top:0,behavior:'smooth'});
  }
  async function saveEntry(e) {
    e.preventDefault();
    if (!supabase) return;
    if (!slots.length || !chosenTopic || conflict) return;
    setSaving(true); setNotice(''); setError('');
    const payload = {person:loginPerson,study_date:date,slots:[...slots].sort(),topic:chosenTopic,notes};
    const result = editing
      ? await supabase.from('study_logs').update({...payload,updated_at:new Date().toISOString()}).eq('id',editing).eq('person',loginPerson)
      : await supabase.from('study_logs').insert(payload);
    if (result.error) setError(result.error.message);
    else { setNotice(editing?'Entry updated.':'Study session saved.'); resetForm(); await loadRows(); }
    setSaving(false);
  }
  async function deleteEntry(id) {
    if (!supabase || !window.confirm('Delete this study entry?')) return;
    const {error} = await supabase.from('study_logs').delete().eq('id',id).eq('person',loginPerson);
    if (error) setError(error.message); else { setNotice('Entry deleted.'); await loadRows(); }
  }
  const grouped = rows.reduce((acc,row)=>{ (acc[row.study_date] ||= []).push(row); return acc; },{});

  const weekDays = Array.from({length:7},(_,index)=>{
    const day=addDays(logWeekStart,index);
    const key=dateKey(day);
    return {date:day,key,entries:grouped[key]||[]};
  });
  const logMonthLabel = addDays(logWeekStart,3).toLocaleDateString(undefined,{month:'long',year:'numeric'});
  function renderDayEntries(day) {
    const dayRows=grouped[day]||[];
    return <section className="day-group" key={day}>
      <div className="day-heading"><CalendarDays size={16}/><strong>{prettyDate(day)}</strong><span>{dayRows.reduce((sum,row)=>sum+hoursFor(row),0)} total hrs logged</span></div>
      {dayRows.map(row=><article className="log-entry" key={row.id}>
        <div className={`avatar ${row.person==='Samarth'?'samarth':'ankita'}`}>{row.person[0]}</div>
        <div className="entry-main"><div className="entry-top"><strong>{row.person}</strong><span className="entry-hours">{hoursFor(row)} hrs</span></div><div className="entry-topic">{row.topic}</div><div className="entry-slots">{(row.slots||[]).map(slot=><span key={slot}>{slot}</span>)}</div>{row.notes&&<p className="entry-notes">{row.notes}</p>}</div>
        {row.person===person&&<div className="entry-actions"><button className="icon-btn" title="Edit your entry" onClick={()=>startEdit(row)}><Pencil size={15}/></button><button className="icon-btn danger-icon" title="Delete entry" onClick={()=>deleteEntry(row.id)}><Trash2 size={15}/></button></div>}
      </article>)}
    </section>;
  }

  if (!unlocked) return <LoginScreen onUnlock={unlockDashboard}/>;

  if (!supabase) return <main className="page">\n    <LoveSticker/><div className="setup-card">
    <div className="brand-mark"><Activity/></div><h1>Connect your Supabase project</h1>
    <p className="muted">The app is ready. Add your Supabase Project URL and publishable/anon key as environment variables to connect the shared database.</p>
    <ol><li>Copy <code>.env.example</code> to <code>.env</code>.</li><li>Fill in <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>.</li><li>Restart the dev server, or add the same variables in Vercel before deploying.</li></ol>
  </div></main>;

  return <main className="page">
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><Activity/></div><div><div className="eyebrow">SAMARTH × ANKITA</div><h1>DSA & Personal Tracker</h1></div></div>
      <div className="topbar-actions"><button className="wallpaper-toggle" onClick={toggleWallpaper} title="Switch wallpaper" aria-label="Switch wallpaper"><ImageIcon size={14}/><span>{wallpaper === 'chicago' ? 'Chicago' : 'New York City'}</span></button><button className="lock-btn" onClick={lockDashboard}><LockKeyhole size={14}/> Lock</button></div>
    </header>

    <section className="intro">
      <div><div className="eyebrow">CONSISTENCY OVER INTENSITY</div><h2>Your progress, <em>in hours.</em></h2><p className="rotating-quote" key={quoteIndex} aria-live="polite">{DSA_QUOTES[quoteIndex]}</p></div>
    </section>

    {error && <div className="alert error"><AlertTriangle size={17}/>{error}</div>}
    {focusError && <div className="alert error"><AlertTriangle size={17}/>{focusError}</div>}
    {workoutError && <div className="alert error"><AlertTriangle size={17}/>{workoutError}</div>}
    {notice && <div className="session-toast" role="status" aria-live="polite"><span className="session-toast-icon"><Check size={16}/></span><span className="session-toast-message">{notice}</span><button className="session-toast-close" aria-label="Dismiss notification" onClick={()=>setNotice('')}><X size={15}/></button></div>}

    <section className="section-head"><div><div className="eyebrow">OVERVIEW</div><h3>Your stats</h3></div><div className="overview-actions"><button className="ghost-btn" onClick={()=>downloadMonthlyReport(rows,today,loginPerson,practiceSolved)} disabled={loading}><NotebookPen size={15}/> Download monthly report PDF</button><button className="ghost-btn" onClick={loadRows}><RefreshCw size={15}/> Refresh</button></div></section>
    <div className="stats-row">
      <StatCard name="Samarth" stats={stats.Samarth} accent="samarth" focusedDays={focusedDays}/>
      <StatCard name="Ankita" stats={stats.Ankita} accent="ankita" workoutDays={workoutDays}/>
    </div>

    <section className="charts-grid">
      <div className="panel chart-panel">
        <div className="panel-title"><div><div className="eyebrow">THIS WEEK</div><h3>Daily study hours</h3></div><span className="chart-tag">Mon – Sun</span></div>
        <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={weekChart} barGap={5} margin={{top:10,right:8,left:-18,bottom:0}}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8ebef"/><XAxis dataKey="date" tick={{fontSize:11,fill:'#7b8492'}} axisLine={false} tickLine={false}/><YAxis allowDecimals={false} tick={{fontSize:11,fill:'#7b8492'}} axisLine={false} tickLine={false}/><Tooltip/><Legend/><Bar dataKey="Samarth" fill="#C99A4E" radius={[4,4,0,0]}/><Bar dataKey="Ankita" fill="#8DA9C4" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
      </div>
      <div className="panel countdown-panel">
        <div className="countdown-heading">
          <div><div className="eyebrow">WEEKLY PACE &amp; REMAINING</div><h3>Target countdown</h3></div>
        </div>
        <div className="countdown-people">
          {PEOPLE.map(person=>{
            const completed=stats[person].week;
            const remaining=Math.max(0,16-completed);
            const daysLeft=today.getDay()===0?1:8-today.getDay();
            const pace=remaining/daysLeft;
            const percent=Math.min(100,Math.round(completed/16*100));
            const dailyTotals=Array.from({length:7},(_,i)=>{
              const d=addDays(startOfWeek(today),i);
              const key=dateKey(d);
              return {date:d,hours:rows.filter(r=>r.person===person&&r.study_date===key).reduce((sum,r)=>sum+hoursFor(r),0)};
            });
            const best=dailyTotals.reduce((best,day)=>day.hours>best.hours?day:best,{date:today,hours:0});
            const status=remaining===0?'Target reached':pace<=2?'On Track':'Needs attention';
            return <div className={'countdown-person '+(person==='Ankita'?'ankita':'samarth')} key={person}>
              <div className="countdown-person-name"><span className="countdown-avatar">{person==='Samarth'?'S':'A'}</span><strong>{person}</strong></div>
              <div className="countdown-remaining">{remaining}h remaining</div>
              <div className="countdown-progress-copy">To reach 16h target ({percent}% done)</div>
              <div className={'countdown-status '+(remaining===0?'complete':pace<=2?'on-track':'needs-attention')}>{status}</div>
              <div className="countdown-pace">{remaining===0?'Weekly target completed':(pace<=2?'Need ~':'Required pace: ')+pace.toFixed(1)+'h / day ('+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][today.getDay()]+'–Sun)'}</div>
              <div className="countdown-best">✨ Best day: {best.hours>0?best.date.toLocaleDateString(undefined,{weekday:'short'})+' ('+best.hours.toFixed(1)+'h)':'Not logged yet'}</div>
            </div>;
          })}
        </div>
        <div className="countdown-stretch">
          <div className="countdown-stretch-title">Weekly goal progress</div>
          <div className="countdown-goal-bars">
            {PEOPLE.map(person=>{
              const completed=stats[person].week;
              const percent=Math.round(completed/16*100);
              return <div className={'countdown-goal-person '+(person==='Ankita'?'ankita':'samarth')} key={person}>
                <div className="countdown-goal-meta"><strong>{person}</strong><span>{completed} / 16h <b>{percent}%</b></span></div>
                <div className="countdown-goal-track" role="progressbar" aria-label={person+' weekly goal'} aria-valuemin={0} aria-valuemax={16} aria-valuenow={Math.min(completed,16)}>
                  <i style={{width:Math.min(percent,100)+'%'}}/>
                </div>
              </div>;
            })}
          </div>
        </div>
      </div>
    </section>

    <section className={`practice-arena-section ${practiceOpen?'is-open':''}`}>
      <div className="practice-arena-top">
        <div className="practice-arena-main">
          <div className="practice-arena-icon"><Code2 size={24}/></div>
          <div className="practice-arena-copy">
            <div className="eyebrow">DSA PRACTICE</div>
            <h3>Practice Arena</h3>
            <p>Choose a topic, filter by difficulty, and find your next problem.</p>
          </div>
        </div>
        <button type="button" className="practice-arena-toggle" onClick={()=>setPracticeOpen(open=>!open)}>
          {practiceOpen?'Close arena':'Browse problems'} <ChevronDown size={15} className={practiceOpen?'is-rotated':''}/>
        </button>
      </div>
      {practiceOpen && <div className="practice-arena-browser">
        <div className="practice-progress">
          <div className="practice-progress-heading">
            <div><div className="eyebrow">INDIVIDUAL PROGRESS</div><strong>Questions solved</strong></div>
          </div>
          <div className="practice-progress-split">
            <div className="practice-progress-person samarth">
              <div className="practice-progress-person-heading">
                <span><i className="practice-person-dot samarth"/>Samarth</span>
                <b>{practiceSamarthCount} / {PRACTICE_PROBLEMS.length}</b>
              </div>
              <div className="target-track practice-progress-track" role="progressbar" aria-label="Samarth solved questions" aria-valuemin={0} aria-valuemax={PRACTICE_PROBLEMS.length} aria-valuenow={practiceSamarthCount}>
                <div className="target-fill practice-person-fill samarth" style={{width:(PRACTICE_PROBLEMS.length ? Math.min(100,practiceSamarthCount/PRACTICE_PROBLEMS.length*100) : 0)+'%'}}/>
              </div>
            </div>
            <div className="practice-progress-person ankita">
              <div className="practice-progress-person-heading">
                <span><i className="practice-person-dot ankita"/>Ankita</span>
                <b>{practiceAnkitaCount} / {PRACTICE_PROBLEMS.length}</b>
              </div>
              <div className="target-track practice-progress-track" role="progressbar" aria-label="Ankita solved questions" aria-valuemin={0} aria-valuemax={PRACTICE_PROBLEMS.length} aria-valuenow={practiceAnkitaCount}>
                <div className="target-fill practice-person-fill ankita" style={{width:(PRACTICE_PROBLEMS.length ? Math.min(100,practiceAnkitaCount/PRACTICE_PROBLEMS.length*100) : 0)+'%'}}/>
              </div>
            </div>
          </div>
        </div>
        {practiceError && <div className="practice-error" role="status">{practiceError}</div>}
        <div className="practice-filter-label">TOPIC · 27 MODULES</div>
        <div className="practice-topic-chips">
          {PRACTICE_TOPICS.map(item=><button type="button" key={item} className={practiceTopic===item?'active':''} onClick={()=>setPracticeTopic(item)}>{item}</button>)}
        </div>
        <div className="practice-selected-topic">
          <strong>{practiceTopic}</strong>
          <span>{PRACTICE_PROBLEMS.filter(problem=>problem.topic===practiceTopic).length} curated problems</span>
        </div>
        {['Easy','Medium','Hard'].map(level => {
          const levelProblems = PRACTICE_PROBLEMS.filter(problem=>problem.topic===practiceTopic && problem.difficulty===level);
          return levelProblems.length ? <section className="practice-difficulty-group" key={level}>
            <div className="practice-level-heading">
              <span className={`practice-level-dot ${level.toLowerCase()}`}/>
              <strong>{level}</strong><span>{levelProblems.length} questions</span>
            </div>
            <div className="practice-problem-list">
              {levelProblems.map(problem=>{
                const samarthSolved = isPracticeSolved(problem.number,'Samarth');
                const ankitaSolved = isPracticeSolved(problem.number,'Ankita');
                const currentSolved = isPracticeSolved(problem.number,loginPerson);
                return <div className="practice-problem-row" key={problem.topic+'-'+problem.number}>
                  <a className="practice-problem-link" href={`https://leetcode.com/problems/${PRACTICE_LEETCODE_SLUGS[problem.number]}/`} target="_blank" rel="noreferrer">
                    <span className="practice-problem-number">#{problem.number}</span>
                    <span className="practice-problem-name">{problem.context}</span>
                    <ArrowUpRight size={15}/>
                  </a>
                  <div className="practice-problem-status">
                    <div className="practice-solved-by">
                      {samarthSolved && <span className="practice-solved-chip samarth">Samarth ✓</span>}
                      {ankitaSolved && <span className="practice-solved-chip ankita">Ankita ✓</span>}
                    </div>
                    <button type="button" className={`practice-solve-button ${currentSolved?'is-solved':''}`} onClick={()=>togglePracticeSolved(problem)} disabled={!loginPerson || practiceSaving!==null}>
                      {practiceSaving===problem.number?'Saving…':currentSolved?'Solved ✓':'Mark solved'}
                    </button>
                  </div>
                </div>;
              })}
            </div>
          </section> : null;
        })}
        <p className="practice-arena-footnote">Questions open directly on LeetCode. In-portal coding and submissions remain a separate future upgrade.</p>
      </div>}
    </section>

    <div className="chat-section-wrap">
      <section className="section-head chat-heading">
        <div><div className="eyebrow">YOUR CONVERSATION</div><h3><MessageCircle size={19}/> Direct messages</h3><p>Open a conversation, exchange code snippets, or share PDFs.</p></div>
      </section>
      <button type="button" className="chat-contact" onClick={openChat} aria-expanded={chatOpen}>
        <span className={`chat-contact-avatar ${otherPerson==='Ankita'?'ankita':'samarth'}`}>{otherPerson[0]}</span>
        <span className="chat-contact-details"><strong>{otherPerson}</strong><small>{chatOpen?'Conversation open':'Open conversation'}</small></span>
        {unreadMessages.length>0 && <span className="chat-unread-dot" aria-label={`${unreadMessages.length} unread messages`} title={`${unreadMessages.length} unread messages`}/>}
        <span className="chat-contact-arrow">{chatOpen?'Open':'View chat'} <ArrowUpRight size={14}/></span>
      </button>
      {chatOpen && <section className="panel chat-panel">
        <div className="chat-panel-top"><strong>Chat with {otherPerson}</strong><button type="button" className="ghost-btn" onClick={()=>setChatOpen(false)}><X size={14}/> Close</button></div>
        <div className="chat-thread" aria-live="polite">
          {chatLoading ? <div className="empty-state">Loading conversation…</div> :
            messages.length === 0 ? <div className="empty-state"><MessageCircle size={24}/><strong>No messages yet</strong><span>Start your conversation with {otherPerson}.</span></div> :
            messages.map(message=><article className={`chat-message ${message.sender===loginPerson?'mine':'theirs'}`} key={message.id}>
              <div className="chat-message-meta"><strong>{message.sender}</strong><time>{new Date(message.created_at).toLocaleString([], {dateStyle:'medium',timeStyle:'short'})}</time></div>
              {message.message_type==='code' ? <div className="code-message">
                <div className="code-message-head"><span><Code2 size={14}/> {message.code_language || 'Code'}</span><button type="button" className="icon-btn" title="Copy code" onClick={()=>navigator.clipboard?.writeText(message.body)}><Copy size={14}/></button></div>
                <pre><code>{message.body}</code></pre>
              </div> : message.message_type==='file' ? <>
                {message.body && <p className="chat-message-body">{message.body}</p>}
                <a className="chat-file-link" href={message.attachment_url} target="_blank" rel="noreferrer">
                  <FileText size={20}/>
                  <span><strong>{message.attachment_name || 'PDF attachment'}</strong><small>{message.attachment_size ? `${(message.attachment_size / 1024 / 1024).toFixed(2)} MB · PDF` : 'PDF document'}</small></span>
                  <ArrowUpRight size={15}/>
                </a>
              </> : <p className="chat-message-body">{message.body}</p>}
            </article>)
          }
        </div>
        {chatError && <div className="alert error compact">{chatError}</div>}
        <form className="chat-composer" onSubmit={sendMessage}>
          <div className="chat-composer-tools">
            <button type="button" className={`ghost-btn ${codeMode?'active-tool':''}`} onClick={()=>setCodeMode(value=>!value)}><Code2 size={15}/>{codeMode?'Code message':'Add code'}</button>
            {codeMode && <label className="language-select">Language
              <select value={codeLanguage} onChange={e=>setCodeLanguage(e.target.value)}>
                <option>Python</option><option>C++</option><option>Java</option><option>JavaScript</option><option>C</option><option>SQL</option><option>Other</option>
              </select>
            </label>}
            <label className="ghost-btn chat-attach-btn">
              <Paperclip size={15}/> Attach PDF
              <input ref={attachmentInputRef} type="file" accept="application/pdf,.pdf" onChange={selectChatPdf} disabled={chatSending}/>
            </label>
            {attachmentFile && <div className="chat-selected-file">
              <FileText size={15}/><span>{attachmentFile.name}</span>
              <button type="button" className="icon-btn" title="Remove PDF" onClick={()=>{setAttachmentFile(null);if(attachmentInputRef.current)attachmentInputRef.current.value='';}}><X size={13}/></button>
            </div>}
          </div>
          <textarea className={codeMode?'chat-input code-input':'chat-input'} rows={codeMode?9:3} value={messageDraft} onChange={e=>setMessageDraft(e.target.value)} placeholder={codeMode?'Write or paste your code here…':'Write a message or add a PDF…'} />
          <div className="chat-send-row"><span>{attachmentFile?'PDF attached · Maximum 10 MB.':'Messages are shared with '+otherPerson+'. PDFs are shared as links.'}</span><button className="primary-btn" type="submit" disabled={(!messageDraft.trim()&&!attachmentFile)||chatSending}><Send size={15}/>{chatSending?'Sending…':'Send'}</button></div>
        </form>
      </section>}
    </div>

    <section className="section-head log-heading"><div><div className="eyebrow">DAILY CHECK-IN</div><h3>{editing?'Edit your entry':'Log a study session'}</h3><p>Each selected slot counts for the hours shown.</p></div></section>
    <form className="panel form-panel" onSubmit={saveEntry}>
      <div className="field-label">I'M LOGGING AS</div>
      <div className="person-switch"><button type="button" className="selected" disabled><span className={`avatar small ${loginPerson==='Samarth'?'samarth':'ankita'}`}>{loginPerson[0]}</span>{loginPerson}</button></div>
      <div className="field"><label htmlFor="study-date">Study date</label><input id="study-date" type="date" value={date} onChange={e=>setDate(e.target.value)} required/></div>
      <div className="slot-columns">
        <div><div className="field-label">MORNING SLOTS</div><div className="slot-grid morning">{MORNING.map(s=><button type="button" key={s} className={`slot ${slots.includes(s)?'active':''}`} onClick={()=>toggleSlot(s)}><strong>{s}</strong><small className="slot-time">{SLOT_TIMES[s]}</small><small>2 study hours</small></button>)}<button type="button" className={`slot custom-slot ${slots.includes('C1')?'active':''}`} onClick={()=>toggleSlot('C1')}><strong>C1 <span className="custom-slot-name">(Custom)</span></strong><small className="slot-time">Flexible study block</small><small>1 study hour</small></button><button type="button" className={`slot custom-slot ${slots.includes('C2')?'active':''}`} onClick={()=>toggleSlot('C2')}><strong>C2 <span className="custom-slot-name">(Custom)</span></strong><small className="slot-time">Flexible study block</small><small>2 study hours</small></button></div></div>
        <div><div className="field-label">EVENING / NIGHT SLOTS</div><div className="slot-grid evening">{EVENING.map(s=><button type="button" key={s} className={`slot ${slots.includes(s)?'active':''}`} onClick={()=>toggleSlot(s)}><strong>{s}</strong><small className="slot-time">{SLOT_TIMES[s]}</small><small>2 study hours</small></button>)}</div></div>
      </div>
      {conflict && <div className="alert error compact"><AlertTriangle size={16}/>{conflict} Remove one of the overlapping slots to continue.</div>}
      <div className="hours-summary"><div><span className="muted">Selected slots</span><strong>{slots.length} <small>/ 9</small></strong></div><div className="hours-total"><span className="muted">Total study time</span><strong>{slots.reduce((total,slot)=>total+(slot==='C1'?1:2),0)}<small> hrs</small></strong></div></div>
      <div className="field"><label htmlFor="topic">Topic studied</label><select id="topic" value={topic} onChange={e=>{setTopic(e.target.value);setCustomTopic('');}}><option value="">Choose a SigmaX roadmap topic…</option>{topics.map(t=><option key={t.label} value={t.value}>{t.label}</option>)}</select></div>
      <div className="field"><label htmlFor="custom-topic">Or enter a custom topic</label><input id="custom-topic" value={customTopic} onChange={e=>setCustomTopic(e.target.value)} placeholder="e.g. Two pointers, recursion practice"/></div>
      <div className="field"><label htmlFor="notes">Additional details / comments <span className="muted">(optional)</span></label><textarea id="notes" rows="4" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="What did you cover? What was difficult? Add any notes for later…"/></div>
      <div className="form-actions"><button className="primary-btn" type="submit" disabled={saving||!slots.length||!chosenTopic||!!conflict}>{saving?'Saving…':<><Plus size={17}/> {editing?'Save changes':'Add study entry'}</>}</button>{editing&&<button className="ghost-btn" type="button" onClick={resetForm}>Cancel edit</button>}</div>
    </form>

    <details className="settings panel" open={showSettings} onToggle={e=>setShowSettings(e.currentTarget.open)}>
      <summary><span><Users size={17}/> Names & preferences</span><ChevronDown size={17}/></summary>
      <div className="settings-content"><p>Default names used by the tracker.</p><div className="name-pills"><span>Samarth</span><span>Ankita</span></div><small>Names are currently fixed in this version. No PIN or account is required.</small></div>
    </details>

    <section className="section-head activity-heading"><div><div className="eyebrow">SHARED HISTORY</div><h3>Study log</h3><p>All entries, grouped by date. Switch your name above to edit your own entries.</p></div></section>
    <section className="study-calendar panel">
      <div className="study-calendar-top">
        <div className="study-month-nav">
          <button type="button" aria-label="Previous week" onClick={()=>{setLogWeekStart(value=>addDays(value,-7));setSelectedLogDay('');}}><ChevronLeft size={18}/></button>
          <strong>{logMonthLabel}</strong>
          <button type="button" aria-label="Next week" onClick={()=>{setLogWeekStart(value=>addDays(value,7));setSelectedLogDay('');}}><ChevronRight size={18}/></button>
        </div>
        <div className="study-calendar-actions">
          {loginPerson==='Samarth'&&<div className="focus-checkin-wrap">
            <button type="button" className="calendar-toggle" onClick={()=>setShowFocusOptions(value=>!value)} disabled={focusSaving}>
              <Activity size={15}/>{focusSaving?'Saving…':'Log focus'}
            </button>
            {showFocusOptions&&<div className="focus-checkin-menu">
              <button type="button" className={todayFocusStatus==='focused'?'selected':''} onClick={()=>saveFocusCheckin('focused')}>🌿 Focused today</button>
              <button type="button" className={todayFocusStatus==='unfocused'?'selected':''} onClick={()=>saveFocusCheckin('unfocused')}>Not focused today</button>
            </div>}
          </div>}
          {loginPerson==='Ankita'&&<div className="focus-checkin-wrap">
            <button type="button" className="calendar-toggle" onClick={()=>setShowWorkoutOptions(value=>!value)} disabled={workoutSaving}>
              <Dumbbell size={15}/>{workoutSaving?'Saving…':'Log workout'}
            </button>
            {showWorkoutOptions&&<div className="focus-checkin-menu">
              <button type="button" className={todayWorkoutStatus==='workout'?'selected':''} onClick={()=>saveWorkoutCheckin('workout')}>🏋️ Worked out today</button>
              <button type="button" className={todayWorkoutStatus==='rest'?'selected':''} onClick={()=>saveWorkoutCheckin('rest')}>Rest day</button>
            </div>}
          </div>}
          <button type="button" className="calendar-toggle" onClick={()=>{setShowAllLogEntries(value=>!value);setSelectedLogDay('');}}>
            <CalendarDays size={15}/>{showAllLogEntries?'Close':'Calendar'}
          </button>
        </div>
      </div>
      <div className="study-week-scroll">
        <div className="study-week-grid">
          {weekDays.map(({date:day,key,entries})=>{
            const summaries=PEOPLE.map(name=>{
              const hours=entries.filter(row=>row.person===name).reduce((sum,row)=>sum+hoursFor(row),0);
              return hours?{name,hours}:null;
            }).filter(Boolean);
            const workoutLogged=workoutCheckins.some(item=>item.study_date===key&&item.status==='workout');
            return <button type="button" key={key} className={`study-day-tile ${entries.length?'has-study':''} ${workoutLogged?'has-workout':''} ${selectedLogDay===key?'selected':''}`} onClick={()=>{setShowAllLogEntries(false);setSelectedLogDay(value=>value===key?'':key);}}>
              <strong>{day.toLocaleDateString(undefined,{weekday:'short',day:'numeric'})}</strong>
              <span className="study-day-summaries">{summaries.length?summaries.map(item=><span key={item.name}>{item.name} · {item.hours} {item.hours===1?'hr':'hrs'}</span>):<span className="study-day-empty"> </span>}</span>
              {workoutLogged&&<span className="workout-calendar-marker">🏋️ Ankita · Workout</span>}
            </button>;
          })}
        </div>
      </div>
    </section>
    <div className="shared-log">
      {loading?<div className="empty-state">Loading study history…</div>:Object.keys(grouped).length===0?<div className="empty-state"><NotebookPen size={25}/><strong>No sessions logged yet</strong><span>Your first study entry will appear here.</span></div>:
      showAllLogEntries?Object.keys(grouped).sort((a,b)=>b.localeCompare(a)).map(renderDayEntries):
      selectedLogDay?renderDayEntries(selectedLogDay):null}
    </div>
    <footer><span>DSA STUDY TRACKER</span><span>Built for consistency · 17-week SigmaX roadmap</span></footer>
  </main>;
}
