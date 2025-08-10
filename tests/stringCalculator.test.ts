import { StringCalculator } from "../src/stringCalculator";

describe("String Calculator", () => {
  let stringCalculator: StringCalculator;

  beforeEach(() => {
    stringCalculator = new StringCalculator();
  });

  test("should call add method once with empty string", () => {
    const addSpy = jest.spyOn(stringCalculator, "add");
    stringCalculator.add("");
    expect(addSpy).toHaveBeenCalledTimes(1);
  });

  test("should return 0 for an empty string", () => {
    expect(stringCalculator.add("")).toBe(0);
  });

  test("should return the number for a single number string", () => {
    expect(stringCalculator.add("5")).toBe(5);
  });

  test("should return sum of numbers separated by commas", () => {
    expect(stringCalculator.add("1,2,3,4,5")).toBe(15);
  });

  test("should handle non-numeric strings in between", () => {
    expect(() => stringCalculator.add("1,abc,3")).toThrow(
      new Error("Invalid input: non-numeric value found")
    );
  });

  test("should handle new lines between numbers", () => {
    expect(stringCalculator.add("1\n2,3")).toBe(6);
  });

  test("should support custom delimiters", () => {
    expect(stringCalculator.add("//;\n1;2")).toBe(3);
  });

  test("should throw error for negative values", () => {
    expect(() => stringCalculator.add("1,-2,3")).toThrow(
      new Error("negatives not allowed -2")
    );
  });

  test("should throw error for negative values with custom delimiter", () => {
    expect(() => stringCalculator.add("//#\n1#-2#3")).toThrow(
      new Error("negatives not allowed -2")
    );
  });

  test("should throw error for multiple negative values with all values included in error message", () => {
    expect(() => stringCalculator.add("1,-2,3,-4,5,-6,-9")).toThrow(
      new Error("negatives not allowed -2,-4,-6,-9")
    );
  });

  test("should throw error for multiple negative values with all values included in error message with custom delimiter", () => {
    expect(() =>
      stringCalculator.add("//@@##\n1@@##-2@@##3@@##-4@@##5@@##-6@@##-9")
    ).toThrow(new Error("negatives not allowed -2,-4,-6,-9"));
  });

  test("should return the add method called count 0 initially", () => {
    expect(stringCalculator.getCalledCount()).toBe(0);
  });

  test("should increment the add method called count after calling add method", () => {
    expect(stringCalculator.add("1,2")).toBe(3);
    expect(stringCalculator.getCalledCount()).toBe(1);
    expect(stringCalculator.add("//;\n1;2")).toBe(3);
    expect(stringCalculator.getCalledCount()).toBe(2);
    expect(() =>
      stringCalculator.add("//@@##\n1@@##-2@@##3@@##-4@@##5@@##-6@@##-9")
    ).toThrow(new Error("negatives not allowed -2,-4,-6,-9"));
    expect(stringCalculator.getCalledCount()).toBe(3);
  });

  test(" should ignore the numbers greater than 1000 and return sum", () => {
    expect(stringCalculator.add("2,1001")).toBe(2);
  });

  test("should ignore the numbers greater than 1000 with custom delimiter and return sum", () => {
    expect(stringCalculator.add("//;\n2;1001")).toBe(2);
  });

  test("should handle delimeter of any length", () => {
    // Example “//[***]\n1***2***3” == 6
    expect(stringCalculator.add("//[***]\n1***2***3")).toBe(6);
  });

  test("should handle delimeter of any length", () => {
    // Example “//[((]\n1((2((3((77” == 6
    expect(stringCalculator.add("//[((]\n1((2((3((77")).toBe(83);
  });

  test("should handle multiple delimeters", () => {
    // Example “//[*][#]\n1*2#3*4” == 10
    expect(stringCalculator.add("//[*][#]\n1*2#3*4")).toBe(10);
  });

  test("should handle multiple delimiters of any length", () => {
    // Example “//[**][##]\n1**2##3**4” == 10
    expect(stringCalculator.add("//[**][##]\n1**2##3**4")).toBe(10);
  });

  test("should handle multiple delimiters of any length", () => {
    // Example “//[**][##][__]\n1**2##3**4__5” == 15
    expect(stringCalculator.add("//[**][##][__]\n1**2##3**4__5")).toBe(15);
  });
});
