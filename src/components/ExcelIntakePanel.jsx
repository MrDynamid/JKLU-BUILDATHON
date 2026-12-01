import React, { useState, useRef, useId } from 'react';
import {
  FileSpreadsheet,
  Upload,
  Download,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Zap,
  PlusCircle,
  RefreshCw
} from 'lucide-react';
import {
  SAMPLE_TEMPLATE_CATALOG,
  downloadSampleExcelTemplate,
  parseScheduleFile
} from '../utils/excelIntakeParser';

export function ExcelIntakePanel({
  onApplyParsedIntake,
  onNotify,
  compact = false,
  defaultMode = 'replace'
}) {
  const fileInputRef = useRef(null);
  const inputId = useId();
  const tableCaptionId = useId();

  const [parsedResult, setParsedResult] = useState(null);
  const [importMode, setImportMode] = useState(defaultMode); // 'replace' | 'append'
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;
    setIsParsing(true);
    try {
      const result = await parseScheduleFile(file);
      setParsedResult(result);
      if (onNotify) {
        if (result.errorsCount > 0) {
          onNotify(
            'Excel Parsed with Validation Errors',
            `${result.rows.length} rows scanned — fix ${result.errorsCount} error(s) or apply valid rows.`,
            'amber'
          );
        } else {
          onNotify(
            'Excel Workbook Verified',
            `${result.rows.length} rows (${result.intakeCourses.length} schedule blocks) ready to generate.`,
            'success'
          );
        }
      }
    } catch (err) {
      console.error('Excel parse failed:', err);
      if (onNotify) {
        onNotify('Unable to Read File', 'Please upload a valid .xlsx, .xls, or .csv workbook.', 'error');
      }
    } finally {
      setIsParsing(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  };

  const handleDownloadTemplate = (key) => {
    const fileName = downloadSampleExcelTemplate(key);
    if (onNotify) {
      onNotify('Excel Template Downloaded', `${fileName} saved. Edit rows or upload directly to test.`, 'success');
    }
  };

  const handleApplyAndGenerate = (runGenerator = true) => {
    if (!parsedResult || !parsedResult.intakeCourses.length) return;
    onApplyParsedIntake({
      courses: parsedResult.intakeCourses,
      facultyOverrides: parsedResult.facultyOverrides,
      mode: importMode,
      runGenerator,
      fileName: parsedResult.fileName
    });
  };

  return (
    <section
      aria-label="Import Schedule from Excel or CSV"
      className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
    >
      {/* Header Bar */}
      <div className="px-4 py-3.5 sm:px-5 border-b border-slate-200 bg-slate-50/70 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <FileSpreadsheet className="w-5 h-5 text-emerald-700" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 leading-tight">
              University-Wide Excel Bulk Intake (.xlsx / .csv)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Upload one sheet spanning Years 1–4, sections, J1/J2 sub-sections, and blocked slots to generate a clash-free master timetable in one run.
            </p>
          </div>
        </div>

        {/* Mode selector: Replace vs Append */}
        <fieldset className="grid grid-cols-2 sm:inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl p-1 w-full md:w-auto">
          <legend className="sr-only">Import merge mode</legend>
          <button
            type="button"
            onClick={() => setImportMode('replace')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer text-center ${
              importMode === 'replace'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Generate From Sheet Only
          </button>
          <button
            type="button"
            onClick={() => setImportMode('append')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer text-center ${
              importMode === 'append'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Merge Into Existing
          </button>
        </fieldset>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Upload Dropzone + 3 Downloadable Templates */}
        <div className={`grid grid-cols-1 ${compact ? '' : 'lg:grid-cols-12'} gap-4`}>
          {/* Upload Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`${compact ? '' : 'lg:col-span-5'} rounded-xl border-2 border-dashed p-4 flex flex-col items-center justify-center text-center transition-colors ${
              isDragging
                ? 'border-blue-500 bg-blue-50/70'
                : 'border-slate-300 bg-slate-50/50 hover:border-blue-400 hover:bg-slate-50'
            }`}
          >
            <Upload className="w-6 h-6 text-blue-600 mb-2" />
            <label htmlFor={inputId} className="text-xs font-bold text-slate-900 cursor-pointer">
              Drop Excel/CSV workbook here or{' '}
              <span className="text-blue-600 underline underline-offset-2">browse file</span>
            </label>
            <p className="text-[11px] text-slate-500 mt-1 max-w-xs leading-relaxed">
              Columns: <code>Faculty Name</code>, <code>Faculty Code</code>, <code>Course Name</code>, <code>Course Code</code>, <code>Lecture Hours</code>, <code>Lab Hours</code>, <code>Assigned Sections</code>, <code>Sub-Section Split</code>, <code>Unavailable Slots</code>
            </p>
            <input
              ref={fileInputRef}
              id={inputId}
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileChange}
              className="sr-only"
            />
            <button
              type="button"
              disabled={isParsing}
              onClick={() => fileInputRef.current?.click()}
              className="mt-3 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer flex items-center gap-1.5"
            >
              {isParsing ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Parsing Workbook...</span>
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  <span>Select .xlsx / .csv File</span>
                </>
              )}
            </button>
          </div>

          {/* 3 Ready-to-Download Sample Templates */}
          <div className={`${compact ? '' : 'lg:col-span-7'} flex flex-col justify-between gap-2.5`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">
                Download Sample Excel Templates ({SAMPLE_TEMPLATE_CATALOG.length} Ready Workbooks)
              </span>
              <span className="text-[11px] text-slate-500">Ready to download &amp; re-upload</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SAMPLE_TEMPLATE_CATALOG.map((tpl) => (
                <div
                  key={tpl.key}
                  className="p-3 rounded-xl border border-slate-200 bg-white hover:border-blue-300 transition-colors flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900 leading-snug">{tpl.title}</div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">{tpl.description}</p>
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleDownloadTemplate(tpl.key)}
                      className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 text-slate-800 hover:text-blue-800 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download .xlsx</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Parsed Validation Preview Table */}
        {parsedResult && (
          <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
            {/* Summary & Global Errors */}
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-slate-900">{parsedResult.fileName}</span>
                <span className="px-2 py-0.5 rounded-md bg-slate-200/70 text-slate-700 font-semibold text-[11px]">
                  {parsedResult.rows.length} rows
                </span>
                {parsedResult.yearsDetected?.length > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold text-[11px]">
                    Scope: {parsedResult.yearsDetected.join(', ')}
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                  {parsedResult.rows.filter((r) => r.status !== 'error').length} Valid
                </span>
                {parsedResult.warningsCount > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-bold text-[11px]">
                    {parsedResult.warningsCount} Warning(s)
                  </span>
                )}
                {parsedResult.errorsCount > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-red-100 text-red-800 font-bold text-[11px]">
                    {parsedResult.errorsCount} Error(s)
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  disabled={!parsedResult.intakeCourses.length}
                  onClick={() => handleApplyAndGenerate(false)}
                  className="px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-slate-600" />
                  <span>Load Into Intake Table</span>
                </button>
                <button
                  type="button"
                  disabled={!parsedResult.intakeCourses.length}
                  onClick={() => handleApplyAndGenerate(true)}
                  className="px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <Zap className="w-3.5 h-3.5 fill-current text-amber-300" />
                  <span>Generate &amp; Update Live Timetable</span>
                </button>
              </div>
            </div>

            {parsedResult.globalErrors?.length > 0 && (
              <div role="alert" className="px-4 py-2 bg-red-50 border-b border-red-200 text-xs text-red-800 font-medium">
                {parsedResult.globalErrors.join(' ')}
              </div>
            )}

            {/* Mobile Card List (< 640px) */}
            <div className="sm:hidden divide-y divide-slate-200 max-h-96 overflow-y-auto">
              {parsedResult.rows.map((row) => (
                <div
                  key={`m-${row.rowNumber}`}
                  className={`p-3.5 space-y-2 text-xs ${
                    row.status === 'error'
                      ? 'bg-red-50/50'
                      : row.status === 'warning'
                        ? 'bg-amber-50/40'
                        : 'bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-slate-900">{row.courseCode || '—'} · {row.courseName || '—'}</div>
                      <div className="text-[11px] text-slate-600 mt-0.5">
                        {row.facultyName || '—'} <span className="font-mono text-slate-400">({row.facultyCode})</span>
                      </div>
                    </div>
                    {row.status === 'valid' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold shrink-0">
                        <CheckCircle2 className="w-3 h-3" /> Valid
                      </span>
                    )}
                    {row.status === 'warning' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold shrink-0">
                        <AlertTriangle className="w-3 h-3" /> Warning
                      </span>
                    )}
                    {row.status === 'error' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-100 text-red-800 text-[10px] font-bold shrink-0">
                        <XCircle className="w-3 h-3" /> Error
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold text-slate-800">
                      {row.lectureHours}L + {row.labHours}P hrs
                    </span>
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      row.isSubSectionSplit ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {row.isSubSectionSplit ? '2 Sub-Sec Split' : 'Merged'}
                    </span>
                    {row.sections.map((s) => (
                      <span key={s} className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-semibold text-slate-700">
                        {s}
                      </span>
                    ))}
                  </div>

                  {Object.keys(row.blockedSlots).length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {Object.entries(row.blockedSlots).map(([d, hrs]) => (
                        <span key={d} className="px-1.5 py-0.5 rounded bg-red-50 border border-red-200 text-red-800 text-[10px] font-semibold">
                          Blocked {d.slice(0, 3)}: {hrs.join(', ')}
                        </span>
                      ))}
                    </div>
                  )}

                  {(row.errors.length > 0 || row.warnings.length > 0) && (
                    <div className="space-y-0.5 text-[11px]">
                      {row.errors.map((err, i) => (
                        <div key={i} className="text-red-700 font-semibold">Row {row.rowNumber}: {err}</div>
                      ))}
                      {row.warnings.map((w, i) => (
                        <div key={i} className="text-amber-800">{w}</div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby={tableCaptionId}
              className="hidden sm:block overflow-x-auto max-h-72 overflow-y-auto"
            >
              <table className="w-full text-left border-collapse text-xs">
                <caption id={tableCaptionId} className="sr-only">
                  Validated rows parsed from uploaded Excel workbook
                </caption>
                <thead className="sticky top-0 z-10 bg-slate-100 text-slate-600 text-[10px] uppercase tracking-wider font-bold">
                  <tr>
                    <th className="py-2 px-3 border-b border-slate-200">Status</th>
                    <th className="py-2 px-3 border-b border-slate-200">Faculty</th>
                    <th className="py-2 px-3 border-b border-slate-200">Course</th>
                    <th className="py-2 px-3 border-b border-slate-200">Lec / Lab Hrs</th>
                    <th className="py-2 px-3 border-b border-slate-200">Sections</th>
                    <th className="py-2 px-3 border-b border-slate-200">Split</th>
                    <th className="py-2 px-3 border-b border-slate-200">Unavailable Windows</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {parsedResult.rows.map((row) => (
                    <tr
                      key={row.rowNumber}
                      className={
                        row.status === 'error'
                          ? 'bg-red-50/50'
                          : row.status === 'warning'
                            ? 'bg-amber-50/40'
                            : 'hover:bg-slate-50/80'
                      }
                    >
                      <td className="py-2 px-3 align-top">
                        {row.status === 'valid' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            <CheckCircle2 className="w-3 h-3" /> Valid
                          </span>
                        )}
                        {row.status === 'warning' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold">
                            <AlertTriangle className="w-3 h-3" /> Warning
                          </span>
                        )}
                        {row.status === 'error' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-100 text-red-800 text-[10px] font-bold">
                            <XCircle className="w-3 h-3" /> Error
                          </span>
                        )}
                        {(row.errors.length > 0 || row.warnings.length > 0) && (
                          <div className="mt-1 space-y-0.5 text-[10px] leading-tight">
                            {row.errors.map((err, i) => (
                              <div key={i} className="text-red-700 font-semibold">Row {row.rowNumber}: {err}</div>
                            ))}
                            {row.warnings.map((w, i) => (
                              <div key={i} className="text-amber-800">{w}</div>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="py-2 px-3 align-top whitespace-nowrap">
                        <div className="font-bold text-slate-900">{row.facultyName || '—'}</div>
                        <div className="text-[10px] font-mono text-slate-500">{row.facultyCode}</div>
                      </td>
                      <td className="py-2 px-3 align-top">
                        <div className="font-bold text-slate-900">{row.courseCode || '—'}</div>
                        <div className="text-[11px] text-slate-600">{row.courseName || '—'}</div>
                      </td>
                      <td className="py-2 px-3 align-top font-semibold text-slate-800 whitespace-nowrap">
                        {row.lectureHours}L + {row.labHours}P hrs
                      </td>
                      <td className="py-2 px-3 align-top">
                        <div className="flex flex-wrap gap-1 max-w-[180px]">
                          {row.sections.map((s) => (
                            <span key={s} className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-semibold text-slate-700">
                              {s}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-2 px-3 align-top whitespace-nowrap">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          row.isSubSectionSplit ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {row.isSubSectionSplit ? '2 Sub-Sec Split' : '1 (Merged)'}
                        </span>
                      </td>
                      <td className="py-2 px-3 align-top text-[11px] text-slate-600">
                        {Object.keys(row.blockedSlots).length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {Object.entries(row.blockedSlots).map(([d, hrs]) => (
                              <span key={d} className="px-1.5 py-0.5 rounded bg-red-50 border border-red-200 text-red-800 text-[10px] font-semibold">
                                {d.slice(0, 3)}: {hrs.join(', ')}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-slate-400">None</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
