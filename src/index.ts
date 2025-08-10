import { StringCalculator } from "./stringCalculator";

const stringCalculator = new StringCalculator();
console.log('Input 1: ""');
console.log("Output 1:", stringCalculator.add(""));
console.log('Input 2: "1"');
console.log("Output 2:", stringCalculator.add("1"));
console.log('Input 3: "1,2"');
console.log("Output 3:", stringCalculator.add("1,2"));
console.log('Input 4: "1,2,3"');
console.log("Output 4:", stringCalculator.add("1,2,3"));
console.log('Input 5: "1\\n2,3"');
console.log("Output 5:", stringCalculator.add("1\n2,3"));
console.log('Input 6: "//;\\n1;2;3"');
console.log("Output 6:", stringCalculator.add("//;\n1;2;3"));
console.log('Input 7: "//@\n1001@2@3"');
console.log("Output 7:", stringCalculator.add("//@\n1001@2@3"));
console.log('Input 8: "//[**]\\n1**2**3"');
console.log("Output 8:", stringCalculator.add("//[**]\n1**2**3"));
console.log('Input 9: "//[*][#]\\n1*2#3*4"');
console.log("Output 9:", stringCalculator.add("//[*][#]\n1*2#3*4"));
console.log('Input 10: "//[***][###][!!]\\n1***2###3***4!!5"');
console.log(
  "Output 10:",
  stringCalculator.add("//[***][###][!!]\n1***2###3***4!!5")
);

// For Negative value

try {
  console.log('Input 11: "//[**][##][!!]\\n-1**2##3!!4"');
  console.log(
    "Output 11:",
    stringCalculator.add("//[**][##][!!]\n-1**2##3!!4")
  );
} catch (error: any) {
  console.error("Error:", error.message);
}

// For Negative values

try {
  console.log('Input 12: "//[**][##][!!]\\n-1**-2##3!!-4"');
  console.log(
    "Output 12:",
    stringCalculator.add("//[**][##][!!]\n-1**-2##3!!-4")
  );
} catch (error: any) {
  console.error("Error:", error.message);
}
