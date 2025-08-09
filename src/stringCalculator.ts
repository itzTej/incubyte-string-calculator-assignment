export class StringCalculator {
  private addCounter: number;

  constructor() {
    this.addCounter = 0;
  }

  getCalledCount(): number {
    return this.addCounter;
  }

  add(input: string): number {
    this.addCounter++;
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
    const negativeNumbers = numbersArray.filter(
      (num) => parseInt(num.trim()) < 0
    );
    if (negativeNumbers.length > 0) {
      throw new Error(`negatives not allowed ${negativeNumbers.join(",")}`);
    }

    let sum = numbersArray.reduce((acc, num) => {
      if (isNaN(parseInt(num.trim()))) {
        throw new Error("Invalid input: non-numeric value found");
      }
      if (parseInt(num.trim()) < 0) {
        throw new Error(`negatives not allowed ${num.trim()}`);
      }
      if (parseInt(num.trim()) > 1000) {
        return acc; // Ignore numbers greater than 1000
      }

      return acc + parseInt(num);
    }, 0);

    return sum;
  }
}
