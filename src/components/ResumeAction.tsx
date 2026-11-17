import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

const resumePath = '/Roshan_Sharma_Resume.pdf';
const storageResumePath = '/manus-storage/Roshan_Sharma_Resume_80c286f0.pdf';

type ResumeActionProps = {
  compact?: boolean;
};

export default function ResumeAction({ compact = false }: ResumeActionProps) {
  const [downloadPath, setDownloadPath] = useState<string | null>(resumePath);

  useEffect(() => {
    const controller = new AbortController();

    const isServedAsPdf = async (path: string) => {
      try {
        const response = await fetch(path, { method: 'HEAD', signal: controller.signal });
        const contentType = response.headers.get('content-type') ?? '';
        return response.ok && contentType.toLowerCase().includes('pdf');
      } catch {
        return false;
      }
    };

    const verifyResume = async () => {
      if (await isServedAsPdf(resumePath)) {
        if (!controller.signal.aborted) setDownloadPath(resumePath);
        return;
      }

      if (await isServedAsPdf(storageResumePath)) {
        if (!controller.signal.aborted) setDownloadPath(storageResumePath);
        return;
      }

      if (!controller.signal.aborted) setDownloadPath(null);
    };

    void verifyResume();
    return () => controller.abort();
  }, []);

  const className = `button button--resume${compact ? ' button--compact' : ''}`;

  if (downloadPath) {
    return (
      <a className={className} href={downloadPath} download="Roshan_Sharma_Resume.pdf">
        <Download size={16} aria-hidden="true" />
        <span>Download resume</span>
      </a>
    );
  }

  return (
    <button
      className={className}
      type="button"
      disabled
      title="Resume PDF could not be verified."
      aria-label="Download resume - PDF unavailable"
    >
      <Download size={16} aria-hidden="true" />
      <span>Download resume</span>
    </button>
  );
}
