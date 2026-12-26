import { useEffect, useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { composeResume, type ProfessionalResumeId } from "../composition";
import ResumePDF from "../pdf/ResumePDF";
import { registerAcademicFonts } from "../pdf/academic-styles";
import "./academic-resume.css";

type ResumeProps = { resumeId: ProfessionalResumeId };

export default function ResumeRoute({ resumeId }: ResumeProps) {
  return <ProfessionalPreview key={resumeId} resumeId={resumeId} />;
}

function ProfessionalPreview({ resumeId }: ResumeProps) {
  const [model] = useState(() => composeResume(resumeId));
  const [url, setUrl] = useState<string>();
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    let objectUrl: string | undefined;

    async function generate() {
      try {
        registerAcademicFonts();
        const blob = await pdf(<ResumePDF model={model} />).toBlob();
        if (active) {
          objectUrl = URL.createObjectURL(blob);
          setUrl(objectUrl);
        }
      } catch (err) {
        if (active) {
          console.error("Resume PDF generation failed", err);
          setError(true);
        }
      }
    }

    // Skip the discarded effect during StrictMode's development remount.
    const timer = window.setTimeout(generate, 0);
    return () => {
      active = false;
      window.clearTimeout(timer);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [model]);

  const fallback = (
    <p>
      Your browser cannot display the embedded PDF.{" "}
      <a className="underline" href={url} target="_blank" rel="noreferrer">
        Open the résumé PDF
      </a>
    </p>
  );

  return (
    <div className="academic-preview">
      <div className="academic-controls">
        <div>
          <h1>{model.basics.name} · Professional Résumé</h1>
          <p>A4 · Use the PDF viewer’s print control to print.</p>
        </div>
        {url && (
          <div>
            <a href={url} download={model.outputFilename}>Download PDF</a>
            <a href={url} target="_blank" rel="noreferrer">Open PDF</a>
          </div>
        )}
      </div>
      {error ? (
        <p role="alert">The résumé PDF could not be generated. Reload to try again.</p>
      ) : !url ? (
        <p role="status">Preparing résumé…</p>
      ) : navigator.pdfViewerEnabled === false ? (
        fallback
      ) : (
        <object
          className="academic-document"
          data={url + "#view=FitH"}
          type="application/pdf"
          aria-label={model.basics.name + " professional résumé preview"}
        >
          {fallback}
        </object>
      )}
    </div>
  );
}
