export default interface ExplanationSectionText {
  title?: string;
  paragraphs: { title?: string; content: string[] }[];
}
