/**
 * EXPORT MODULE
 */

import { ExportRequest, PDFExportResult, CounselorViewResult } from './types';
import { generatePDF } from './pdfGenerator';
import { generateCounselorView } from './counselorView';

export async function exportComposedOutput(request: ExportRequest): Promise<PDFExportResult | CounselorViewResult> {
  if (request.format === 'pdf') {
    const pdfResult = await generatePDF(request.composed_output, {
      filename: `career-simulation-${new Date().toISOString().split('T')[0]}.pdf`,
    });
    
    if (pdfResult.success && pdfResult.pdf_data) {
      return {
        success: true,
        pdf_data: pdfResult.pdf_data,
        metadata: { format: 'pdf', generated_at: new Date().toISOString() },
      };
    } else {
      return {
        success: false,
        error: pdfResult.error || 'PDF generation failed',
        metadata: { format: 'pdf', generated_at: new Date().toISOString() },
      };
    }
  } else {
    const counselorView = generateCounselorView(request.composed_output);
    return {
      success: true,
      content: counselorView,
      metadata: { format: 'counselor_view', generated_at: new Date().toISOString() },
    };
  }
}


