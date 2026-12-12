import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, ExternalLink, QrCode } from 'lucide-react';
import { usePortal } from '../context/PortalContext';

interface UpiQrCardProps {
  amount?: number;
  note?: string;
}

export const UpiQrCard: React.FC<UpiQrCardProps> = ({ amount, note }) => {
  const { siteContent } = usePortal();
  const bank = siteContent.bank;

  const [qrUrl, setQrUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const amountParam = amount && amount > 0 ? `&am=${amount.toFixed(2)}` : '';
  const noteParam = note ? `&tn=${encodeURIComponent(note)}` : '';
  const upiUri = `upi://pay?pa=${encodeURIComponent(bank.upiId)}&pn=${encodeURIComponent(
    bank.upiMerchantName
  )}${amountParam}${noteParam}&cu=INR`;

  useEffect(() => {
    if (bank.customQrDataUrl) {
      setQrUrl(bank.customQrDataUrl);
      return;
    }
    QRCode.toDataURL(upiUri, {
      width: 240,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0F2942',
        light: '#FFFFFF',
      },
    })
      .then(setQrUrl)
      .catch(() => setQrUrl(''));
  }, [upiUri, bank.customQrDataUrl]);

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(bank.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-[#DCE6F2] bg-white p-6 shadow-sm">
      <div className="text-center">
        <p className="text-xs font-bold tracking-wider text-[#1B78B4] uppercase">
          {bank.upiMerchantName}
        </p>
        <h4 className="mt-1 text-xl font-bold text-[#9E2A2B]">
          Scan and Pay {amount && amount > 0 ? `• ₹${amount.toLocaleString('en-IN')}` : ''}
        </h4>
      </div>

      <div className="mx-auto mt-4 flex h-52 w-52 items-center justify-center rounded-xl border-2 border-[#E5E7EB] bg-white p-3">
        {qrUrl ? (
          <img
            src={qrUrl}
            alt={`UPI Scan and Pay QR Code for ${bank.upiMerchantName}`}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-slate-400">
            <QrCode className="h-10 w-10" />
            <span className="text-xs">Generating QR...</span>
          </div>
        )}
      </div>

      <div className="mt-4 rounded-xl bg-[#F4F7FA] p-3">
        <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
          Official UPI ID
        </p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <code className="break-all text-xs font-semibold text-[#14213D]">{bank.upiId}</code>
          <button
            type="button"
            onClick={handleCopyUpi}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1B78B4] shadow-xs ring-1 ring-slate-200 transition hover:bg-[#EDF6FC]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      <a
        href={upiUri}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F2942] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1B78B4]"
      >
        <span>Open in Paytm / GPay / PhonePe App</span>
        <ExternalLink className="h-3.5 w-3.5" />
      </a>

      <p className="mt-2.5 text-center text-xs text-slate-500">
        {bank.customQrDataUrl
          ? 'Custom Bank/UPI Standee QR uploaded by Admin.'
          : 'Dynamic UPI QR & deep link generated from official VPA.'}
      </p>
    </div>
  );
};
