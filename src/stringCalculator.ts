export class StringCalculator {
  add(input: string): number {
    if (input === "") {
      return 0;
    }

    const numbersArray = input.split(/[\n,]/);

    let sum = numbersArray.reduce((acc, num) => {
      if (isNaN(parseInt(num.trim()))) {
        throw new Error("Invalid input: non-numeric value found");
      }
      return acc + parseInt(num);
    }, 0);

    return sum;
  }
}
