import JSZip from 'jszip';
import { CodeFile, AnalysisReport } from '../types';

export function downloadSingleFile(filename: string, content: string, mimeType = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function exportAllAsZip(files: CodeFile[], report?: AnalysisReport): Promise<void> {
  const zip = new JSZip();

  // Add source files
  const srcFolder = zip.folder('src');
  const includeFolder = zip.folder('include');
  const docsFolder = zip.folder('docs');

  files.forEach((file) => {
    if (file.path.startsWith('include/')) {
      includeFolder?.file(file.name, file.content);
    } else if (file.path.startsWith('docs/')) {
      docsFolder?.file(file.name, file.content);
    } else if (file.path.startsWith('src/')) {
      srcFolder?.file(file.name, file.content);
    } else {
      zip.file(file.name, file.content);
    }
  });

  if (report) {
    const reportMarkdown = generateMarkdownReport(report, files);
    zip.file('ANALYSIS_REPORT.md', reportMarkdown);
    zip.file('analysis_summary.json', JSON.stringify(report, null, 2));
  }

  const content = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(content);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${report?.fileName || 'extracted_firmware_code'}_export.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function generateMarkdownReport(report: AnalysisReport, files: CodeFile[]): string {
  return `# 📜 تقرير التحليل البرمجي الشامل (Firmware & Code Analysis Report)
**تاريخ التحليل:** ${new Date().toLocaleString('ar-SA')} | **الملف:** \`${report.fileName}\`

---

## 🔍 معلومات الملف والخصائص الهندسية
- **حجم الملف:** ${(report.fileSize / 1024).toFixed(2)} KB (${report.fileSize} Bytes)
- **نوع الملف المُستخرج:** ${report.fileType}
- **المعمارية المستهدفة (Architecture):** ${report.architecture}
- **المترجم وبيئة البناء:** ${report.compiler}
- **بصمة SHA-256:** \`${report.sha256}\`
- **بصمة MD5:** \`${report.md5}\`
- **CRC32 Checksum:** \`${report.crc32}\`
- **مستوى سلامة الكود والجاهزية:** ${report.securityScore}%

---

## 🛠️ الميزات والوحدات البرمجية المكتشفة
${report.detectedFeatures.map((f) => `-  ${f}`).join('\n')}

---

## 📁 قائمة الملفات والأكواد المستخرجة (${files.length} ملفات جاهزة للتصدير والتشغيل)
| اسم الملف | المسار | اللغة | الحالة | الحجم |
| :--- | :--- | :--- | :--- | :--- |
${files
  .map(
    (f) =>
      `| \`${f.name}\` | \`${f.path}\` | ${f.language.toUpperCase()} | ${f.status} | ${(
        f.size / 1024
      ).toFixed(2)} KB |`
  )
  .join('\n')}

---

## ⚡ أقسام الذاكرة المستخرجة (Binary Memory Sections)
| القسم | عنوان البداية | الحجم | الخصائص | الإنتروبيا (Entropy) |
| :--- | :--- | :--- | :--- | :--- |
${report.sections
  .map(
    (s) =>
      `| \`${s.name}\` | \`${s.startAddr}\` | ${s.size} B | \`${s.flags}\` | ${s.entropy.toFixed(
        2
      )} |`
  )
  .join('\n')}

---
*تم توليد هذا التقرير تلقائيًا بواسطة منصة Code & Firmware Studio Pro.*
`;
}
