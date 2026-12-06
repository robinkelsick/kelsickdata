import PDFDocument from "pdfkit";
import { resume } from "../data/resume";
import { formatDateRange } from "./dates";

export function generateResume(): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "LETTER",
      margins: {
        top: 42,
        bottom: 42,
        left: 45,
        right: 45,
      },
      bufferPages: true,
      info: {
        Title: `${resume.name} - Resume`,
        Author: resume.name,
        Subject: "Professional Resume",
      },
    });

    const chunks: Buffer[] = [];

    doc.on("data", (chunk: Buffer) => {
      chunks.push(chunk);
    });

    doc.on("end", () => {
      resolve(Buffer.concat(chunks));
    });

    doc.on("error", reject);

    const colors = {
      primary: "#172033",
      secondary: "#475569",
      text: "#222222",
      line: "#CBD5E1",
    };

    const contentWidth =
      doc.page.width -
      doc.page.margins.left -
      doc.page.margins.right;

    function ensureSpace(height: number) {
      const bottom =
        doc.page.height - doc.page.margins.bottom;

      if (doc.y + height > bottom) {
        doc.addPage();
      }
    }

    function sectionHeading(title: string) {
      ensureSpace(55);

      doc.moveDown(0.8);

      doc
        .font("Helvetica-Bold")
        .fontSize(11)
        .fillColor(colors.primary)
        .text(title.toUpperCase());

      const y = doc.y + 3;

      doc
        .moveTo(doc.page.margins.left, y)
        .lineTo(
          doc.page.width - doc.page.margins.right,
          y
        )
        .strokeColor(colors.line)
        .lineWidth(0.75)
        .stroke();

      doc.y = y + 9;
    }

    // Header
    doc
      .font("Helvetica-Bold")
      .fontSize(24)
      .fillColor(colors.primary)
      .text(resume.name);

    doc
      .font("Helvetica")
      .fontSize(12)
      .fillColor(colors.secondary)
      .text(resume.title);

    doc.moveDown(0.4);

    const contactDetails = [
      resume.location,
      resume.email,
    ].filter(Boolean);

    doc
      .fontSize(9)
      .text(contactDetails.join(" | "));

    if (resume.linkedin) {
      doc.text(resume.linkedin, {
        link: resume.linkedin,
      });
    }

    if (resume.github) {
      doc.text(resume.github, {
        link: resume.github,
      });
    }

    // Professional Summary
    sectionHeading("Professional Summary");

    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(colors.text)
      .text(resume.summary, {
        lineGap: 2,
      });

    // Skills
    sectionHeading("Core Skills");

    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(colors.text)
      .text(resume.skills.join(" | "), {
        lineGap: 2,
      });

    // Professional Experience
    sectionHeading("Professional Experience");

    resume.experience.forEach((experience) => {
      ensureSpace(85);

      doc
        .font("Helvetica-Bold")
        .fontSize(11)
        .fillColor(colors.primary)
        .text(experience.company || experience.role);

      if (experience.company) {
        doc
          .font("Helvetica")
          .fontSize(10)
          .fillColor(colors.text)
          .text(experience.role);
      }

      doc
        .font("Helvetica")
        .fontSize(9)
        .fillColor(colors.secondary)
        .text(
          formatDateRange(
            experience.startDate,
            experience.endDate
          )
        );

      doc.moveDown(0.4);

      experience.responsibilities.forEach(
        (responsibility) => {
          doc
            .font("Helvetica")
            .fontSize(9.5)
            .fillColor(colors.text);

          const height = doc.heightOfString(
            responsibility,
            {
              width: contentWidth - 14,
              lineGap: 1.5,
            }
          );

          ensureSpace(height + 5);

          doc.text(
            `• ${responsibility}`,
            {
              indent: 10,
              lineGap: 1.5,
            }
          );

          doc.moveDown(0.15);
        }
      );

      doc.moveDown(0.65);
    });

    // Education
    sectionHeading("Education");

    resume.education.forEach((education) => {
      ensureSpace(65);

      doc
        .font("Helvetica-Bold")
        .fontSize(11)
        .fillColor(colors.primary)
        .text(education.institution);

      doc
        .font("Helvetica")
        .fontSize(10)
        .fillColor(colors.text)
        .text(education.program);

      doc
        .fontSize(9.5)
        .fillColor(colors.secondary)
        .text(education.description, {
          lineGap: 1.5,
        });

      doc.moveDown(0.5);
    });

    // Certifications
    sectionHeading("Certifications");

    resume.certifications.forEach((certificate) => {
      ensureSpace(45);

      doc
        .font("Helvetica-Bold")
        .fontSize(11)
        .fillColor(colors.primary)
        .text(certificate.title);

      doc
        .font("Helvetica")
        .fontSize(10)
        .fillColor(colors.secondary)
        .text(
          [certificate.issuer, certificate.program]
            .filter(Boolean)
            .join(" | ")
        );

      doc.moveDown(0.5);
    });

    // Page Numbers
    const pages = doc.bufferedPageRange();

    for (
      let i = pages.start;
      i < pages.start + pages.count;
      i++
    ) {
      doc.switchToPage(i);

      const originalMargin = doc.page.margins.bottom;
      doc.page.margins.bottom = 0;

      doc
        .font("Helvetica")
        .fontSize(8)
        .fillColor(colors.secondary)
        .text(
          `${resume.name} | Page ${i + 1} of ${pages.count}`,
          doc.page.margins.left,
          doc.page.height - 27,
          {
            width: contentWidth,
            align: "center",
            lineBreak: false,
          }
        );

      doc.page.margins.bottom = originalMargin;
    }

    doc.end();
  });
}