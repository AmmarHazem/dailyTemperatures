# Daily Temperatures

## Problem Description

Given an array of integers `temperatures` representing the daily temperatures, return an array `answer` such that `answer[i]` is the number of days you have to wait after the `i`th day to get a warmer temperature. If there is no future day for which this is possible, keep `answer[i] == 0` instead.

## Example

**Input:** `temperatures = [73,74,75,71,69,72,76,73]`

**Output:** `[1,1,4,2,1,1,0,0]`

**Explanation:**
- Day 0: 73° → wait 1 day → 74° (warmer)
- Day 1: 74° → wait 1 day → 75° (warmer)  
- Day 2: 75° → wait 4 days → 76° (warmer)
- Day 3: 71° → wait 2 days → 72° (warmer)
- Day 4: 69° → wait 1 day → 72° (warmer)
- Day 5: 72° → wait 1 day → 76° (warmer)
- Day 6: 76° → no warmer temperature in the future
- Day 7: 73° → no warmer temperature in the future

## Solution Approach

The solution uses a **monotonic stack** approach with the following algorithm:

1. Initialize an `answer` array filled with zeros
2. Use a stack to keep track of temperatures and their indices
3. For each temperature:
   - While the stack is not empty and the current temperature is warmer than the top of the stack:
     - Pop the stack and calculate the waiting days
     - Update the answer array
   - Push the current temperature and its index onto the stack
4. Return the answer array

## Time and Space Complexity

- **Time Complexity:** O(n) - Each temperature is pushed and popped at most once
- **Space Complexity:** O(n) - In the worst case, the stack could contain all temperatures

## Code Implementation

```javascript
/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function (temperatures) {
  const answer = Array(temperatures.length).fill(0);
  const stack = [];
  
  for (let i = 0; i < temperatures.length; i += 1) {
    const temp = temperatures[i];
    
    while (stack.length && stack[stack.length - 1].temp < temp) {
      const { temp: stackTemp, index } = stack.pop();
      answer[index] = i - index;
    }
    
    stack.push({ temp, index: i });
  }
  
  return answer;
};
```

## Usage

```javascript
// Example usage
const temperatures = [73, 74, 75, 71, 69, 72, 76, 73];
const result = dailyTemperatures(temperatures);
console.log(result); // [1, 1, 4, 2, 1, 1, 0, 0]
```

## Algorithm Explanation

The key insight is using a monotonic stack (decreasing temperatures) to efficiently find the next warmer temperature for each day:

1. **Stack Structure:** Each stack element contains `{temp, index}` representing a temperature and its day index
2. **Monotonic Property:** The stack maintains temperatures in decreasing order (colder temperatures at the top)
3. **Processing:** When we encounter a warmer temperature, we can resolve all previous colder temperatures that were waiting for a warmer day
4. **Efficiency:** Each temperature is processed at most twice (pushed once, potentially popped once)

This approach is optimal because it avoids the O(n²) brute force solution of checking each future day for every current day.
