import { Upload, Lock, CheckCircle2, Download, Printer, Search, Trash2, AlertCircle } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { CURRICULUM_AUDIT } from '../data/curriculumIndex';
import { CertificateFieldConfig, CertificateTemplateConfig, IssuedCertificate, UserState } from '../types';
import { formatSystemDate, generateCertificateId } from '../utils/storage';

interface CertificateViewProps {
  userState: UserState;
  onUpdateTemplate: (cfg: CertificateTemplateConfig) => void;
  onIssueCertificate: (cert: IssuedCertificate) => void;
  onGoToExam: () => void;
}

const COURSE_NAME = 'LinguaRise — Complete English Learning & Teaching Program';

type FieldKey = keyof CertificateTemplateConfig['fields'];

const FIELD_LABELS: Record<FieldKey, string> = {
  participantName: 'Participant Name',
  role: 'Role (Student / Teacher)',
  courseName: 'Course Name',
  levelCompleted: 'Level Completed',
  issueDate: 'Issue Date',
  certificateId: 'Certificate ID',
};

export function CertificateView({
  userState,
  onUpdateTemplate,
  onIssueCertificate,
  onGoToExam,
}: CertificateViewProps) {
  const [tab, setTab] = useState<'generate' | 'template' | 'verify'>('generate');
  const [fullName, setFullName] = useState(userState.studentName || '');
  const [role, setRole] = useState<'Student' | 'Teacher'>('Student');
  const [activeField, setActiveField] = useState<FieldKey>('participantName');
  const [verifyQuery, setVerifyQuery] = useState('');
  const [pdfStatus, setPdfStatus] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const totalLessons = CURRICULUM_AUDIT.lessonCount;
  const completedCount = userState.completedLessonIds.length;
  const completionPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  // Strict completion gate: requires 100% lessons completed AND final graduation exam passed
  const isCourseFullyCompleted = completedCount >= totalLessons && userState.finalExamPassed;

  const today = useMemo(() => formatSystemDate(new Date()), []);
  const previewCertId = useMemo(
    () =>
      userState.issuedCertificates[0]?.certificateId ||
      generateCertificateId(role),
    [role, userState.issuedCertificates]
  );

  const template = userState.certificateTemplate;

  const handleUploadTemplate = (e: ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please upload a PNG, JPG, or WebP image file of your certificate template.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setUploadError('Template image must be under 4 MB for reliable local storage and PDF export.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      const img = new Image();
      img.onload = () => {
        onUpdateTemplate({
          ...template,
          dataUrl,
          fileName: file.name,
          width: img.naturalWidth || 1600,
          height: img.naturalHeight || 1131,
        });
      };
      img.onerror = () => setUploadError('Could not read image dimensions. Try a valid PNG or JPG.');
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const updateField = (key: FieldKey, patch: Partial<CertificateFieldConfig>) => {
    onUpdateTemplate({
      ...template,
      fields: {
        ...template.fields,
        [key]: { ...template.fields[key], ...patch },
      },
    });
  };

  // Render template + overlaid automatic fields onto canvas preserving exact aspect ratio
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !template.dataUrl) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.naturalWidth || template.width;
      canvas.height = img.naturalHeight || template.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const scale = canvas.width / 1000;
      const values: Record<FieldKey, string> = {
        participantName: fullName.trim() || 'Participant Full Name',
        role: `${role} Certificate`,
        courseName: COURSE_NAME,
        levelCompleted: isCourseFullyCompleted
          ? 'All 8 Levels Completed (Pre-Foundation to Mastery & Teaching)'
          : `In Progress — ${completionPercent}% (${completedCount}/${totalLessons} Lessons)`,
        issueDate: today.formatted,
        certificateId: `ID: ${previewCertId}`,
      };

      (Object.keys(template.fields) as FieldKey[]).forEach((key) => {
        const cfg = template.fields[key];
        if (!cfg.visible) return;
        const text = values[key];
        let px = cfg.fontSize * scale;
        const maxWidth = canvas.width * 0.82;
        ctx.textAlign = cfg.align;
        ctx.textBaseline = 'middle';
        ctx.fillStyle = cfg.color;

        // Auto-shrink font size for long names or strings so nothing clips or overflows
        ctx.font = `${cfg.weight} ${px}px "Plus Jakarta Sans", "DM Sans", sans-serif`;
        while (ctx.measureText(text).width > maxWidth && px > 10 * scale) {
          px -= 1.5 * scale;
          ctx.font = `${cfg.weight} ${px}px "Plus Jakarta Sans", "DM Sans", sans-serif`;
        }

        const x = (cfg.x / 100) * canvas.width;
        const y = (cfg.y / 100) * canvas.height;
        ctx.fillText(text, x, y);
      });

      // Clear visible alignment watermark if course is not yet verified complete
      if (!isCourseFullyCompleted) {
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(-0.28);
        ctx.font = `700 ${44 * scale}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
        ctx.textAlign = 'center';
        ctx.fillText('ALIGNMENT PREVIEW ONLY — COURSE INCOMPLETE', 0, 0);
        ctx.restore();
      }
    };
    img.src = template.dataUrl;
  }, [template, fullName, role, isCourseFullyCompleted, completionPercent, completedCount, totalLessons, today.formatted, previewCertId]);

  const handleDownloadOnePagePDF = () => {
    setPdfStatus(null);
    if (!template.dataUrl) {
      setPdfStatus('Upload your official certificate template first.');
      return;
    }
    if (!isCourseFullyCompleted) {
      setPdfStatus('Official PDF export is locked until 100% of lessons and the final exam are completed.');
      return;
    }
    if (!fullName.trim()) {
      setPdfStatus('Please enter your Full Name before issuing the certificate.');
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.width;
    const height = canvas.height;
    const orientation = width >= height ? 'landscape' : 'portrait';
    const pdf = new jsPDF({
      orientation,
      unit: 'px',
      format: [width, height],
      compress: true,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.96);
    pdf.addImage(imgData, 'JPEG', 0, 0, width, height, undefined, 'FAST');

    // Mandatory ONE-PAGE validation before export
    const pageCount = pdf.getNumberOfPages();
    if (pageCount !== 1) {
      setPdfStatus(`Export aborted: expected exactly 1 PDF page, got ${pageCount}.`);
      return;
    }

    const issued: IssuedCertificate = {
      certificateId: previewCertId,
      participantName: fullName.trim(),
      role,
      courseName: COURSE_NAME,
      levelCompleted: 'All 8 Levels (Level 0–7)',
      issueDateFormatted: today.formatted,
      day: today.day,
      month: today.month,
      year: today.year,
      completionPercent: 100,
    };
    onIssueCertificate(issued);

    const safeName = fullName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    pdf.save(`linguarise-certificate-${safeName}.pdf`);
    setPdfStatus(`Verified 1-page PDF generated (Page Count: ${pageCount}) · ID: ${issued.certificateId}`);
  };

  const handlePrint = () => {
    if (!isCourseFullyCompleted || !template.dataUrl) {
      setPdfStatus('Upload your template and complete course requirements before printing an official certificate.');
      return;
    }
    window.print();
  };

  const matchedCert = userState.issuedCertificates.find(
    (c) => c.certificateId.toLowerCase() === verifyQuery.trim().toLowerCase()
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E4E7EC] pb-6">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-bold text-[#0F172A]">
            Automatic Certificate System
          </h1>
          <p className="text-sm text-[#475569] max-w-2xl">
            LinguaRise strictly uses your uploaded certificate design template—preserving all
            borders, logos, colors, and signatures while exporting a verified one-page PDF.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-md self-start sm:self-auto">
          {(
            [
              { id: 'generate', label: 'Issue & Preview' },
              { id: 'template', label: 'Template Setup' },
              { id: 'verify', label: 'Verify ID' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded whitespace-nowrap cursor-pointer ${
                tab === t.id
                  ? 'bg-white text-[#0F766E] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Completion Verification Banner */}
      <div
        className={`p-5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          isCourseFullyCompleted
            ? 'bg-[#F0FDFA] border-[#99F6E4]'
            : 'bg-white border-[#E4E7EC]'
        }`}
      >
        <div className="flex items-start gap-3">
          {isCourseFullyCompleted ? (
            <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
          ) : (
            <Lock className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
          )}
          <div className="space-y-1 text-sm">
            <div className="font-semibold text-[#0F172A]">
              {isCourseFullyCompleted
                ? 'Course Completion Verified — Official Certificate Unlocked'
                : 'Official Certificate Locked Until Course Completion'}
            </div>
            <p className="text-xs text-[#475569] tabular-nums">
              Lessons completed: {completedCount}/{totalLessons} ({completionPercent}%) · Final
              Graduation Exam: {userState.finalExamPassed ? 'Passed (≥80%)' : 'Not passed yet'}
            </p>
          </div>
        </div>
        {!isCourseFullyCompleted && (
          <button
            type="button"
            onClick={onGoToExam}
            className="px-4 py-2 text-xs font-semibold text-[#0F766E] border border-[#0F766E]/40 rounded-md whitespace-nowrap cursor-pointer"
          >
            Go to Final Exam
          </button>
        )}
      </div>

      {/* TEMPLATE UPLOAD & POSITION SETUP OR PREVIEW */}
      {(tab === 'generate' || tab === 'template') && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-4 space-y-5">
            {tab === 'generate' ? (
              <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
                <h2 className="font-display text-base font-bold text-[#0F172A]">
                  Participant Details
                </h2>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#334155]" htmlFor="cert-name">
                    Full Name
                  </label>
                  <input
                    id="cert-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full name exactly as it should appear"
                    className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-md"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-[#334155]">Role</span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Student', 'Teacher'] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`py-2 text-xs font-semibold rounded-md border cursor-pointer ${
                          role === r
                            ? 'bg-[#0F766E] border-[#0F766E] text-white'
                            : 'bg-white border-[#CBD5E1] text-[#334155]'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F1F5F9] space-y-1.5 text-xs text-[#475569]">
                  <div>
                    <span className="font-semibold text-[#0F172A]">Automatic Date:</span>{' '}
                    {today.formatted}
                  </div>
                  <div>
                    <span className="font-semibold text-[#0F172A]">Day / Month / Year:</span>{' '}
                    {today.day} / {today.month} / {today.year}
                  </div>
                  <div className="font-mono">
                    <span className="font-sans font-semibold text-[#0F172A]">Certificate ID:</span>{' '}
                    {previewCertId}
                  </div>
                </div>

                <div className="pt-3 space-y-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadOnePagePDF}
                    disabled={!isCourseFullyCompleted || !template.dataUrl}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md transition-colors ${
                      isCourseFullyCompleted && template.dataUrl
                        ? 'bg-[#0F766E] hover:bg-[#115E59] text-white cursor-pointer'
                        : 'bg-[#E2E8F0] text-[#64748B] cursor-not-allowed'
                    }`}
                  >
                    <Download className="w-4 h-4" />
                    Download One-Page PDF
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    disabled={!isCourseFullyCompleted || !template.dataUrl}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md border ${
                      isCourseFullyCompleted && template.dataUrl
                        ? 'border-[#0F766E] text-[#0F766E] hover:bg-[#F0FDFA] cursor-pointer'
                        : 'border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                    }`}
                  >
                    <Printer className="w-4 h-4" />
                    Print Certificate
                  </button>
                  {pdfStatus && (
                    <p className="text-xs text-[#334155] p-2.5 rounded bg-[#F8FAFC] border border-[#E4E7EC]">
                      {pdfStatus}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
                <h2 className="font-display text-base font-bold text-[#0F172A]">
                  Field Position Calibration
                </h2>
                <p className="text-xs text-[#475569]">
                  Align each automatic field precisely over the blank lines on your uploaded
                  certificate design.
                </p>

                <select
                  value={activeField}
                  onChange={(e) => setActiveField(e.target.value as FieldKey)}
                  aria-label="Select certificate field to position"
                  className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-md bg-white"
                >
                  {(Object.keys(FIELD_LABELS) as FieldKey[]).map((k) => (
                    <option key={k} value={k}>
                      {FIELD_LABELS[k]}
                    </option>
                  ))}
                </select>

                {(() => {
                  const f = template.fields[activeField];
                  return (
                    <div className="space-y-3 text-xs">
                      <label className="flex items-center justify-between">
                        <span>Visible on Certificate</span>
                        <input
                          type="checkbox"
                          checked={f.visible}
                          onChange={(e) => updateField(activeField, { visible: e.target.checked })}
                        />
                      </label>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span>Horizontal Position (X%)</span>
                          <span className="font-mono tabular-nums">{f.x}%</span>
                        </div>
                        <input
                          type="range"
                          min={5}
                          max={95}
                          value={f.x}
                          onChange={(e) => updateField(activeField, { x: Number(e.target.value) })}
                          className="w-full accent-[#0F766E]"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span>Vertical Position (Y%)</span>
                          <span className="font-mono tabular-nums">{f.y}%</span>
                        </div>
                        <input
                          type="range"
                          min={5}
                          max={95}
                          value={f.y}
                          onChange={(e) => updateField(activeField, { y: Number(e.target.value) })}
                          className="w-full accent-[#0F766E]"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span>Font Size (auto-shrinks if long)</span>
                          <span className="font-mono tabular-nums">{f.fontSize}px</span>
                        </div>
                        <input
                          type="range"
                          min={10}
                          max={72}
                          value={f.fontSize}
                          onChange={(e) =>
                            updateField(activeField, { fontSize: Number(e.target.value) })
                          }
                          className="w-full accent-[#0F766E]"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span>Text Color</span>
                        <input
                          type="color"
                          value={f.color}
                          onChange={(e) => updateField(activeField, { color: e.target.value })}
                          className="w-10 h-7 border border-[#CBD5E1] rounded"
                        />
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Template Upload Card */}
            <div className="bg-white border border-[#E4E7EC] rounded-xl p-5 space-y-3">
              <div className="text-xs font-semibold text-[#0F172A]">
                Official Certificate Template File
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleUploadTemplate}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold border border-[#0F766E] text-[#0F766E] hover:bg-[#F0FDFA] rounded-md cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                {template.dataUrl ? 'Replace Uploaded Template' : 'Upload Your Certificate Template'}
              </button>
              {template.dataUrl && (
                <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                  <span className="truncate max-w-[180px]">{template.fileName}</span>
                  <button
                    type="button"
                    onClick={() => onUpdateTemplate({ ...template, dataUrl: null, fileName: '' })}
                    className="inline-flex items-center gap-1 text-[#B91C1C] cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </button>
                </div>
              )}
              {uploadError && <p className="text-xs text-[#B91C1C]">{uploadError}</p>}
            </div>
          </div>

          {/* Certificate Canvas Preview */}
          <div className="lg:col-span-8">
            {!template.dataUrl ? (
              <div className="bg-white border-2 border-dashed border-[#CBD5E1] rounded-xl min-h-[420px] p-10 flex flex-col items-center justify-center text-center gap-4">
                <Upload className="w-10 h-10 text-[#0F766E]" />
                <div className="space-y-1.5 max-w-md">
                  <h2 className="font-display text-lg font-bold text-[#0F172A]">
                    Waiting for Your Certificate Design Template
                  </h2>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Per your instruction, LinguaRise does not generate a substitute certificate
                    design. Upload your finalized PNG, JPG, or WebP template to preserve your exact
                    artwork, logos, borders, and signatures.
                  </p>
                  <p className="font-bn text-xs text-[#64748B] pt-1">
                    আপনার নির্ধারিত সার্টিফিকেট টেমপ্লেট আপলোড করলে এখানে ঠিক সেই ডিজাইনেই প্রিভিউ ও এক পৃষ্ঠার PDF তৈরি হবে।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-md cursor-pointer"
                >
                  Upload Template Image
                </button>
              </div>
            ) : (
              <div className="bg-white border border-[#E4E7EC] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#64748B]">
                  <span>
                    Exact Template Aspect Ratio ({template.width} × {template.height}px)
                  </span>
                  <span>One-Page PDF Export Enabled</span>
                </div>
                <div
                  id="certificate-print-surface"
                  className="w-full overflow-hidden rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] flex items-center justify-center"
                >
                  <canvas
                    ref={canvasRef}
                    className="w-full h-auto max-h-[640px] object-contain block"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CERTIFICATE VERIFICATION */}
      {tab === 'verify' && (
        <div className="max-w-2xl space-y-6">
          <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Verify Issued Certificate ID
            </h2>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={verifyQuery}
                  onChange={(e) => setVerifyQuery(e.target.value)}
                  placeholder="Enter ID (e.g., LR-S-2026-AB12CD)"
                  className="w-full pl-9 pr-3 py-2 text-sm border border-[#CBD5E1] rounded-md font-mono"
                />
              </div>
            </div>

            {verifyQuery.trim() && (
              matchedCert ? (
                <div className="p-4 rounded-lg bg-[#F0FDFA] border border-[#99F6E4] space-y-1 text-sm">
                  <div className="flex items-center gap-1.5 font-semibold text-[#0F766E]">
                    <CheckCircle2 className="w-4 h-4" />
                    Verified Local Record
                  </div>
                  <p className="text-[#0F172A]">
                    <strong>Name:</strong> {matchedCert.participantName} ({matchedCert.role})
                  </p>
                  <p className="text-xs text-[#334155]">
                    <strong>Course:</strong> {matchedCert.courseName}
                  </p>
                  <p className="text-xs text-[#334155]">
                    <strong>Issued:</strong> {matchedCert.issueDateFormatted} ·{' '}
                    <span className="font-mono">{matchedCert.certificateId}</span>
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] flex items-center gap-2 text-xs text-[#991B1B]">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  No certificate matching that ID was found in this browser’s local ledger.
                </div>
              )
            )}

            <p className="text-xs text-[#64748B]">
              Note: Verification checks certificates issued inside this browser’s local storage.
              Public cross-device verification requires connecting a central backend database.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
