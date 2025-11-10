export default function convertMarkdownToText(response) {
    // Replace markdown headings with bold text, keep bold text, remove list markers, and clean up citations
    const formattedText = response
      .replace(/(?:^|\n)#+\s*(.*?)(?:\n|$)/g, '**$1**\n') // Convert markdown headings (e.g., "# Heading") to bold text
      .replace(/\*\*(.*?)\*\*/g, '$1') // Keep bold text
      .replace(/\d+\.\s*/g, '') // Remove numbered list formatting (e.g., "1. ", "2. ")
      .replace(/\*\s*/g, '') // Remove asterisks used for unordered lists
      .replace(/\n+/g, '\n') // Replace multiple newlines with a single newline
      .replace(/【[^】]*】/g, '') // Remove citation markers like  
      .replace(/\[[^\]]*\]\([^)]*\)/g, ''); // Remove markdown links like [text](url)
  
    return formattedText.trim();
  }