export interface IOCREngine {
  readonly name: string;
  extractText(imageUri: string): Promise<string>;
}
