import { StringCalculator } from "./stringCalculator";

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
});
