import path from 'path';
import { fileURLToPath } from 'url';
import QRCode from 'qrcode';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const qrDir = path.join(__dirname, '../../uploads/qr');

export const generateQrCodeFile = async ({ url, patientId }) => {
  const safeId = String(patientId).replace(/[^a-zA-Z0-9-_]/g, '');
  const filename = `patient-${safeId}-${Date.now()}.png`;
  const filePath = path.join(qrDir, filename);

  await QRCode.toFile(filePath, url, {
    width: 320,
    margin: 2
  });

  return { filePath, filename };
};
