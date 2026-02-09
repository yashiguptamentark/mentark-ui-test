/**
 * PDF GENERATOR
 * 
 * Generates PDF documents from composed output.
 * Supports both jsPDF and alternative PDF generation methods.
 */

import { ComposedOutput } from '../composition/types';
import { formatForPDF } from './formatters';

/**
 * Generate PDF using jsPDF library
 * 
 * NOTE: This requires jsPDF to be installed:
 * npm install jspdf
 * 
 * @param composedOutput - The composed output to convert to PDF
 * @param options - PDF generation options
 * @returns Base64-encoded PDF data or error
 */
export async function generatePDFWithJSPDF(
  composedOutput: ComposedOutput,
  options?: {
    filename?: string;
    orientation?: 'portrait' | 'landscape';
    format?: 'a4' | 'letter';
  }
): Promise<{ success: boolean; pdf_data?: string; error?: string }> {
  try {
    // Dynamic import to avoid build-time errors if jsPDF is not installed
    const jsPDFModule = await import('jspdf');
    // jsPDF may be exported as default (common) or as a named export depending on bundler/version.
    const jsPDF = (jsPDFModule as any).jsPDF ?? (jsPDFModule as any).default;
    
    const pdf = new jsPDF({
      orientation: options?.orientation || 'portrait',
      unit: 'mm',
      format: options?.format || 'a4',
    });

    const formatted = formatForPDF(composedOutput);
    
    // Set font
    pdf.setFontSize(16);
    pdf.text(formatted.title, 20, 20);
    
    // Add metadata
    pdf.setFontSize(10);
    pdf.text(`Version: ${formatted.metadata.version}`, 20, 30);
    pdf.text(`Generated: ${new Date(formatted.metadata.generated_at).toLocaleDateString()}`, 20, 35);
    
    // Add sections
    let yPosition = 45;
    formatted.sections.forEach((section, index) => {
      if (yPosition > 250) {
        pdf.addPage();
        yPosition = 20;
      }
      
      pdf.setFontSize(12);
      pdf.text(section.title, 20, yPosition);
      yPosition += 10;
      
      pdf.setFontSize(10);
      const contentText = JSON.stringify(section.content, null, 2);
      const lines = pdf.splitTextToSize(contentText, 170);
      lines.forEach((line: string) => {
        if (yPosition > 280) {
          pdf.addPage();
          yPosition = 20;
        }
        pdf.text(line, 20, yPosition);
        yPosition += 5;
      });
      
      yPosition += 5; // Space between sections
    });

    // Generate base64 string
    const pdfData = pdf.output('datauristring');
    
    return {
      success: true,
      pdf_data: pdfData,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return {
      success: false,
      error: `PDF generation failed: ${errorMessage}. Please ensure jsPDF is installed: npm install jspdf`,
    };
  }
}

/**
 * Generate PDF (generic wrapper)
 * Attempts to use jsPDF if available, otherwise returns error
 */
export async function generatePDF(
  composedOutput: ComposedOutput,
  options?: {
    filename?: string;
    orientation?: 'portrait' | 'landscape';
    format?: 'a4' | 'letter';
  }
): Promise<{ success: boolean; pdf_data?: string; error?: string }> {
  return generatePDFWithJSPDF(composedOutput, options);
}











