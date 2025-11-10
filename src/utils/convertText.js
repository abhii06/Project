export function formatToReadable(input) {
  if (input === null || input === undefined || typeof input === "number") {
    return input;
  }

  if (typeof input !== "string" || input.trim() === "") {
    return "";
  }

  // Normalize underscores and hyphens to spaces
  let readable = input
    .replace(/[_\-]+/g, " ") // Replace _ or - with space
    .replace(/([a-z])([A-Z])/g, "$1 $2") // Add space before capital letters (camelCase, PascalCase)
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2"); // Add space within all caps sequences like WORKStation

  // Convert everything to lowercase then capitalize the first letter of each word
  readable = readable
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word

  return readable.trim();
}

export function formatToReadableWithoutNumbers(input) {
  if (input === null || input === undefined || typeof input === "number") {
    return input;
  }

  if (typeof input !== "string" || input.trim() === "") {
    return "";
  }

  // Normalize underscores and hyphens to spaces
  let readable = input
    .replace(/[_\-]+/g, " ") // Replace _ or - with space
    .replace(/([a-z])([A-Z])/g, "$1 $2") // Add space before capital letters (camelCase, PascalCase)
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2") // Add space within all caps sequences like WORKStation
    .replace(/[0-9]+/g, ""); // Remove numbers

  // Convert everything to lowercase then capitalize the first letter of each word
  readable = readable
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word

  return readable.trim();
}
