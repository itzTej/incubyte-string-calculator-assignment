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

    let delimiters: string[] = [",", "\n"];

    if (input.startsWith("//")) {
      const multiDelimiterMatch = numbers.match(/^\/\/(\[.+\])+\n(.*)$/);
      if (multiDelimiterMatch) {
        // Extract all delimeters inside square brackets
        const delimeterPart = numbers.match(/^\/\/(.+)\n/);
        if (delimeterPart) {
          const delimeterString = delimeterPart[1];
          const delimeterMatches = [...delimeterString.matchAll(/\[(.+?)\]/g)];
          delimiters = delimeterMatches.map((m) => m[1]);
        }
        numbers = numbers.split("\n")[1];
      } else {
        // single delimiter character match
        const singleDelimiterMatch = input.match(/^\/\/(.+)\n(.*)$/);
        if (singleDelimiterMatch) {
          delimiters = [singleDelimiterMatch[1]];
          numbers = singleDelimiterMatch[2];
        }
      }
    }

    // Escape delimiters for regex and join by '|'
    const escapedDelimiters = delimiters.map((d) =>
      d.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    );
    const delimiterRegex = new RegExp(escapedDelimiters.join("|"));
    const numbersArray = numbers.split(delimiterRegex);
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
