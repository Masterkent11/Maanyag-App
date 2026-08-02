export interface TextBlock {
  text: string;
  boundingTop?: number;
  boundingLeft?: number;
}

export class LayoutReconstructor {
  /**
   * Thermal paper receipts often lose horizontal alignment during OCR.
   * This reconstructor groups text blocks into coherent lines based on vertical offsets.
   */
  static reconstructLines(blocks: TextBlock[]): string {
    if (!blocks || blocks.length === 0) return '';

    // Sort blocks primarily by top position (lines), then left position (columns)
    const sorted = [...blocks].sort((a, b) => {
      const topDiff = (a.boundingTop || 0) - (b.boundingTop || 0);
      if (Math.abs(topDiff) > 8) {
        return topDiff;
      }
      return (a.boundingLeft || 0) - (b.boundingLeft || 0);
    });

    const lines: string[] = [];
    let currentLine: TextBlock[] = [];
    let currentTop = sorted[0]?.boundingTop || 0;

    for (const block of sorted) {
      const blockTop = block.boundingTop || 0;
      if (Math.abs(blockTop - currentTop) <= 10) {
        currentLine.push(block);
      } else {
        lines.push(currentLine.map((b) => b.text).join('   '));
        currentLine = [block];
        currentTop = blockTop;
      }
    }

    if (currentLine.length > 0) {
      lines.push(currentLine.map((b) => b.text).join('   '));
    }

    return lines.join('\n');
  }
}
