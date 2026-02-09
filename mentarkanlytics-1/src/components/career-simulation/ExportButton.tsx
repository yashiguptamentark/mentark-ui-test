/**
 * EXPORT BUTTON COMPONENT
 * 
 * UI component for triggering exports of career simulation results.
 */

"use client";

import { useState } from "react";
import { Download, FileText, User } from "lucide-react";
import { ComposedOutput } from "@/lib/composition/types";
import { exportComposedOutput } from "@/lib/export";

interface ExportButtonProps {
  composedOutput: ComposedOutput;
  onExportStart?: () => void;
  onExportComplete?: (success: boolean) => void;
}

export function ExportButton({ 
  composedOutput, 
  onExportStart,
  onExportComplete 
}: ExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportFormat, setExportFormat] = useState<'pdf' | 'counselor_view' | null>(null);

  const handleExport = async (format: 'pdf' | 'counselor_view') => {
    setIsExporting(true);
    setExportFormat(format);
    onExportStart?.();

    try {
      const result = await exportComposedOutput({
        composed_output: composedOutput,
        format,
      });

      if (result.success) {
        if (format === 'pdf' && 'pdf_data' in result && result.pdf_data) {
          // Download PDF
          const link = document.createElement('a');
          link.href = result.pdf_data;
          link.download = `career-simulation-${new Date().toISOString().split('T')[0]}.pdf`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else if (format === 'counselor_view' && 'content' in result) {
          // Download counselor view as JSON
          const blob = new Blob([JSON.stringify(result.content, null, 2)], { 
            type: 'application/json' 
          });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `career-simulation-counselor-view-${new Date().toISOString().split('T')[0]}.json`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }
        onExportComplete?.(true);
      } else {
        console.error('Export failed:', result.error);
        alert(`Export failed: ${result.error || 'Unknown error'}`);
        onExportComplete?.(false);
      }
    } catch (error) {
      console.error('Export error:', error);
      alert(`Export error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      onExportComplete?.(false);
    } finally {
      setIsExporting(false);
      setExportFormat(null);
    }
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={() => handleExport('pdf')}
        disabled={isExporting}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition
          ${isExporting && exportFormat === 'pdf'
            ? 'bg-slate-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 text-white'
          }
        `}
      >
        <FileText className="h-4 w-4" />
        {isExporting && exportFormat === 'pdf' ? 'Exporting PDF...' : 'Export PDF'}
      </button>
      
      <button
        onClick={() => handleExport('counselor_view')}
        disabled={isExporting}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition
          ${isExporting && exportFormat === 'counselor_view'
            ? 'bg-slate-400 cursor-not-allowed'
            : 'bg-green-600 hover:bg-green-700 text-white'
          }
        `}
      >
        <User className="h-4 w-4" />
        {isExporting && exportFormat === 'counselor_view' ? 'Exporting...' : 'Counselor View'}
      </button>
    </div>
  );
}











