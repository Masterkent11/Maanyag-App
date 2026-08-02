import * as FileSystem from 'expo-file-system';
import { Expense } from '../../expenses/domain/Expense';
import { logger } from '../../../core/logger';

export class ExportService {
  /**
   * Export expenses to a downloadable CSV file.
   */
  static async exportToCSV(expenses: Expense[]): Promise<string> {
    try {
      const headers = 'ID,Date,Merchant/Title,Category,Amount,Payment Method,Is Utility,Notes\n';
      const rows = expenses
        .map((exp) => {
          const title = `"${(exp.title || '').replace(/"/g, '""')}"`;
          const category = `"${(exp.category || '').replace(/"/g, '""')}"`;
          const notes = `"${(exp.notes || '').replace(/"/g, '""')}"`;
          return `${exp.id},${exp.date},${title},${category},${exp.amount},${exp.paymentMethod || 'Cash'},${exp.isUtility ? 'Yes' : 'No'},${notes}`;
        })
        .join('\n');

      const csvContent = headers + rows;
      const dir = (FileSystem as any).cacheDirectory || (FileSystem as any).documentDirectory || '';
      const filePath = `${dir}maanyag_spending_report_${Date.now()}.csv`;

      await FileSystem.writeAsStringAsync(filePath, csvContent, { encoding: FileSystem.EncodingType.UTF8 });
      logger.info('Exported spending report to CSV', { filePath });
      return filePath;
    } catch (err) {
      logger.error('Failed exporting to CSV', err);
      throw err;
    }
  }

  /**
   * Generate clean HTML string formatted for PDF export printing.
   */
  static generatePDFHTML(expenses: Expense[], totalAmount: number): string {
    const rowsHTML = expenses
      .map(
        (exp) => `
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #eee;">${exp.date}</td>
          <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>${exp.title}</strong></td>
          <td style="padding: 10px; border-bottom: 1px solid #eee;">${exp.category}</td>
          <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right; font-weight: bold;">₱${exp.amount.toFixed(2)}</td>
        </tr>`
      )
      .join('');

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Maanyag Financial Spending Report</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 40px; color: #120216; }
            .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #42224A; padding-bottom: 15px; }
            .title { color: #42224A; margin: 0; font-size: 24px; font-weight: 800; }
            .subtitle { color: #9A97A0; margin-top: 5px; font-size: 14px; }
            .hero-box { background: #42224A; color: white; padding: 20px; border-radius: 12px; margin: 20px 0; }
            .hero-title { font-size: 14px; opacity: 0.8; }
            .hero-amount { font-size: 32px; font-weight: bold; margin-top: 5px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #F7F4F7; padding: 10px; text-align: left; color: #42224A; font-size: 12px; text-transform: uppercase; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <h1 class="title">Maanyag Financial Report</h1>
              <div class="subtitle">Generated on ${new Date().toLocaleDateString()}</div>
            </div>
          </div>
          <div class="hero-box">
            <div class="hero-title">Total Spending Period</div>
            <div class="hero-amount">₱${totalAmount.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Merchant</th>
                <th>Category</th>
                <th style="text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHTML}
            </tbody>
          </table>
        </body>
      </html>
    `;
  }
}
