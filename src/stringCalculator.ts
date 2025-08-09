export class StringCalculator {
  add(input: string): number {
    if (input === "") {
      return 0;
    }

    let numbers: string = input;

    let delimiter: RegExp = /[,\n]/;

    if (input.startsWith("//")) {
      const match = input.match(/^\/\/(.+)\n/);
      if (match) {
        delimiter = new RegExp(match[1]);
        numbers = input.substring(input.indexOf("\n") + 1);
      }
    }

    const numbersArray = numbers.split(delimiter);
    let sum = numbersArray.reduce((acc, num) => {
      if (isNaN(parseInt(num.trim()))) {
        throw new Error("Invalid input: non-numeric value found");
      }
      if (parseInt(num.trim()) < 0) {
        throw new Error(`negatives not allowed ${num.trim()}`);
      }
      return acc + parseInt(num);
    }, 0);

    return sum;
  }
}
