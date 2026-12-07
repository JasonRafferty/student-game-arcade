// Year 6 (UK KS2) maths questions, themed around the pit wall. Answers are numbers.
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const generators = [
  () => {
    const a = ri(12, 45), b = ri(5, 19);
    return { topic: 'Addition', text: `The crew has ${a} wheel nuts and brings ${b} more. How many are there now?`, answer: a + b, explain: `${a} + ${b} = ${a + b}` };
  },
  () => {
    const total = ri(20, 60), used = ri(4, 19);
    return { topic: 'Subtraction', text: `The team has ${total} spare tyres and uses ${used}. How many are left?`, answer: total - used, explain: `${total} − ${used} = ${total - used}` };
  },
  () => {
    const cars = ri(2, 12), answer = cars * 4;
    return { topic: 'Multiplication', text: `There are ${cars} cars. Each car needs 4 tyres. How many tyres are needed?`, answer, explain: `${cars} × 4 = ${answer}` };
  },
  () => {
    const boxes = ri(2, 6), each = ri(2, 10), total = boxes * each;
    return { topic: 'Division', text: `Share ${total} tools equally between ${boxes} boxes. How many go in each box?`, answer: each, explain: `${total} ÷ ${boxes} = ${each}` };
  },
  () => {
    const [fraction, parts] = pick([['Half', 2], ['A third', 3], ['A quarter', 4]]);
    const answer = ri(2, 9), total = answer * parts;
    return { topic: 'Fractions', text: `${fraction} of the team's ${total} tyres are soft. How many soft tyres are there?`, answer, explain: `${total} ÷ ${parts} = ${answer}` };
  },
  () => {
    const [percent, divisor] = pick([[10, 10], [25, 4], [50, 2]]);
    const answer = ri(2, 10), total = answer * divisor;
    return { topic: 'Percentages', text: `The tank holds ${total} litres. How many litres is ${percent}% of that?`, answer, explain: `${percent}% means one part out of ${divisor}: ${total} ÷ ${divisor} = ${answer}` };
  },
  () => {
    const first = ri(2, 6) + 0.5, second = ri(1, 4) + 0.5;
    return { topic: 'Decimals', text: `The car drives ${first} km, then another ${second} km. How far does it go in total?`, answer: first + second, explain: `${first} + ${second} = ${first + second}` };
  },
  () => {
    const seats = ri(12, 98), answer = Math.round(seats / 10) * 10;
    return { topic: 'Rounding', text: `${seats} fans are in the stand. Round this to the nearest 10.`, answer, explain: `Look at the ones digit: ${seats} rounds to ${answer}` };
  },
  () => {
    const length = ri(4, 9), width = ri(2, 4), answer = length * width;
    return { topic: 'Area', text: `A rectangular pit box is ${length} metres long and ${width} metres wide. What is its area in square metres?`, answer, explain: `${length} × ${width} = ${answer}` };
  },
];

export function makeQuestion() { return pick(generators)(); }
export function checkAnswer(q, input) {
  const v = Number(String(input).replace(/,/g, '').trim());
  return Number.isFinite(v) && Math.abs(v - q.answer) < 0.011;
}
