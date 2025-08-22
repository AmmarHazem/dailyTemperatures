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
