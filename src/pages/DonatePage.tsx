import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  FileText,
  Gift,
  Heart,
  Landmark,
  Mail,
  Phone,
  Printer,
  Receipt,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { ORG_INFO } from '../data/ngoData';
import { PaymentGateway, TransactionRecord, usePortal } from '../context/PortalContext';
import { UpiQrCard } from '../components/UpiQrCard';

declare global {
  interface Window {
    Paytm?: {
      CheckoutJS?: {
        init: (config: unknown) => Promise<void>;
        invoke: () => void;
      };
    };
  }
}

export const DonatePage: React.FC = () => {
  const { currentUser, siteContent, transactions, addTransaction } = usePortal();
  const bank = siteContent.bank;

  const [activeFlow, setActiveFlow] = useState<'gateway' | 'challan'>('gateway');
  const [mode, setMode] = useState<'Monetary' | 'In-Kind' | 'Sponsorship' | 'Tribute'>('Monetary');
  const [cause, setCause] = useState('Free Health Camps & Medicines');
  const [amount, setAmount] = useState('1000');
  const [donorName, setDonorName] = useState(currentUser?.fullName ?? '');
  const [donorEmail, setDonorEmail] = useState(currentUser?.email ?? '');
  const [donorPhone, setDonorPhone] = useState(currentUser?.phone ?? '');
  const [tributeName, setTributeName] = useState('');
  const [inKindItems, setInKindItems] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Live gateway availability check
  const [gatewayAvailable, setGatewayAvailable] = useState<boolean>(false);
  const [gatewayChecking, setGatewayChecking] = useState<boolean>(true);
  const [gatewayLoading, setGatewayLoading] = useState<boolean>(false);

  // Challan & Receipt Upload state
  const [challanNo] = useState(
    () => `CHL-DASWS-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 899)}`
  );
  const [challanMethod, setChallanMethod] = useState<
    'UPI QR Scan' | 'ICICI Bank NEFT / IMPS' | 'Branch Cash / Cheque Deposit'
  >('UPI QR Scan');
  const [utrRef, setUtrRef] = useState('');
  const [receiptFileName, setReceiptFileName] = useState('');
  const [receiptDataUrl, setReceiptDataUrl] = useState('');

  const [completedTx, setCompletedTx] = useState<TransactionRecord | null>(null);
  const numericAmount = Math.max(0, Number(amount) || 0);

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data) {
          setGatewayAvailable(Boolean(data.paytmConfigured));
        }
      })
      .catch(() => {
        if (active) setGatewayAvailable(false);
      })
      .finally(() => {
        if (active) setGatewayChecking(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const copyValue = (label: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleReceiptFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setFormError('Receipt file must be under 5 MB.');
      return;
    }
    setFormError(null);
    setReceiptFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReceiptDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const loadPaytmCheckoutJs = (host: string, mid: string) =>
    new Promise<void>((resolve, reject) => {
      if (window.Paytm?.CheckoutJS) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = `https://${host}/merchantpgpui/checkoutjs/merchants/${encodeURIComponent(mid)}.js`;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Paytm CheckoutJS'));
      document.body.appendChild(script);
    });

  const handleGatewayFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!donorName.trim() || !donorEmail.trim() || !donorPhone.trim()) {
      setFormError('Please fill in your Full Name, Email, and Phone number.');
      return;
    }

    if (mode === 'In-Kind') {
      const tx = addTransaction({
        gateway: 'In-Kind',
        paymentChannel: 'Physical Donation Pledge',
        gatewayRef: `INKIND-${Date.now().toString().slice(-6)}`,
        donorUserId: currentUser?.id,
        donorName: donorName.trim(),
        donorEmail: donorEmail.trim(),
        donorPhone: donorPhone.trim(),
        mode: 'In-Kind',
        cause,
        amount: 0,
        inKindDetails: inKindItems.trim(),
        status: 'Pending Verification',
      });
      setCompletedTx(tx);
      return;
    }

    if (numericAmount < 10) {
      setFormError('Please enter a donation amount of at least ₹10.');
      return;
    }

    setGatewayLoading(true);
    try {
      const resp = await fetch('/api/paytm/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: numericAmount,
          donorName: donorName.trim(),
          donorEmail: donorEmail.trim(),
          donorPhone: donorPhone.trim(),
          cause,
          mode,
        }),
      });

      const data = await resp.json().catch(() => null);
      if (!resp.ok || !data?.ok || !data?.txnToken) {
        setFormError(
          data?.message ||
            'Payment gateway is currently not available. Please donate via Direct UPI QR / Bank Transfer and upload your Challan & Receipt.'
        );
        setGatewayAvailable(false);
        setGatewayLoading(false);
        return;
      }

      // Live Paytm CheckoutJS launch
      await loadPaytmCheckoutJs(data.host, data.mid);
      const config = {
        root: '',
        flow: 'DEFAULT',
        data: {
          orderId: data.orderId,
          token: data.txnToken,
          tokenType: 'TXN_TOKEN',
          amount: data.amount,
        },
        handler: {
          notifyMerchant: (eventName: string, eventData: unknown) => {
            if (eventName === 'APP_CLOSED') {
              setGatewayLoading(false);
            }
            console.info('Paytm event:', eventName, eventData);
          },
        },
      };
      if (window.Paytm?.CheckoutJS) {
        await window.Paytm.CheckoutJS.init(config);
        window.Paytm.CheckoutJS.invoke();
      } else {
        setFormError('Payment gateway is currently not available.');
      }
    } catch {
      setFormError(
        'Payment gateway is currently not available. Please donate via Direct UPI QR / Bank Transfer and upload your Challan & Receipt.'
      );
      setGatewayAvailable(false);
    } finally {
      setGatewayLoading(false);
    }
  };

  const handleChallanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!donorName.trim() || !donorEmail.trim() || !donorPhone.trim()) {
      setFormError('Please enter your Name, Email, and Phone for the Donation Challan.');
      return;
    }
    if (!utrRef.trim() && !receiptDataUrl) {
      setFormError('Please provide either the UTR / Reference Number or upload the payment receipt.');
      return;
    }

    const gw: PaymentGateway =
      challanMethod === 'UPI QR Scan'
        ? 'UPI QR'
        : challanMethod === 'ICICI Bank NEFT / IMPS'
        ? 'ICICI Bank NEFT'
        : 'Challan & Receipt';

    let uploadedUrl = '';
    try {
      const resp = await fetch('/api/transactions/challan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challanNo,
          gateway: gw,
          paymentChannel: challanMethod,
          gatewayRef: utrRef.trim() || `REF-${challanNo}`,
          donorName: donorName.trim(),
          donorEmail: donorEmail.trim(),
          donorPhone: donorPhone.trim(),
          mode,
          cause,
          amount: numericAmount,
          receiptFileName,
          receiptDataUrl,
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data?.transaction?.receiptUrl) uploadedUrl = data.transaction.receiptUrl;
      }
    } catch {
      // Local storage fallback if Express server is not running
    }

    const tx = addTransaction({
      challanNo,
      gateway: gw,
      paymentChannel: challanMethod,
      gatewayRef: utrRef.trim() || `REF-${challanNo}`,
      donorUserId: currentUser?.id,
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim(),
      donorPhone: donorPhone.trim(),
      mode,
      cause,
      amount: numericAmount,
      receiptFileName: receiptFileName || undefined,
      receiptDataUrl: receiptDataUrl || undefined,
      receiptUrl: uploadedUrl || undefined,
      status: 'Pending Verification',
    });

    setCompletedTx(tx);
  };

  return (
    <div className="pb-16">
      <section className="border-b border-[#E8E2D9] bg-gradient-to-b from-[#FFF4ED] to-[#FAF8F5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#E85D1A] uppercase">
            Support Our Mission
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#14213D] sm:text-5xl">
            Donate &amp; Empower Communities
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Donate via our Paytm Card/UPI gateway (when live merchant credentials are active) or
            directly scan the <strong>UPI QR</strong> / transfer to{' '}
            <strong>{bank.bankName}</strong> and submit your{' '}
            <strong>Donation Challan &amp; Receipt</strong>.
          </p>
        </div>
      </section>

      {/* Ways to Contribute */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-[#14213D]">Ways to Contribute</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              key: 'Monetary' as const,
              title: 'Monetary Donations',
              desc: 'Pay via Card/UPI gateway or Direct UPI QR & Bank Challan.',
              icon: <Heart className="h-5 w-5" />,
            },
            {
              key: 'In-Kind' as const,
              title: 'In-Kind Donations',
              desc: 'Donate clothes, educational materials, medicines, food, or sports equipment.',
              icon: <Gift className="h-5 w-5" />,
            },
            {
              key: 'Sponsorship' as const,
              title: 'Sponsorship Opportunities',
              desc: 'Sponsor the South Bengal Fair, a child’s education, or the clothes drive.',
              icon: <Sparkles className="h-5 w-5" />,
            },
            {
              key: 'Tribute' as const,
              title: 'Memorial or Tribute Gifts',
              desc: 'Make a donation in honor or memory of a loved one.',
              icon: <Building2 className="h-5 w-5" />,
            },
          ].map((way) => (
            <button
              key={way.key}
              type="button"
              onClick={() => {
                setMode(way.key);
                setCompletedTx(null);
                if (way.key === 'In-Kind') setActiveFlow('gateway');
              }}
              className={`rounded-2xl border p-5 text-left transition ${
                mode === way.key
                  ? 'border-[#E85D1A] bg-[#FFF4ED] shadow-xs'
                  : 'border-[#E8E2D9] bg-white hover:border-[#1B78B4]/50'
              }`}
            >
              <div
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                  mode === way.key ? 'bg-[#E85D1A] text-white' : 'bg-[#EDF6FC] text-[#1B78B4]'
                }`}
              >
                {way.icon}
              </div>
              <h3 className="mt-3 font-bold text-[#14213D]">{way.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{way.desc}</p>
            </button>
          ))}
        </div>

        {/* Main Interactive Donation + Challan Area */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
            {!completedTx && mode !== 'In-Kind' && (
              <div className="mb-6 flex flex-wrap gap-2 rounded-2xl bg-[#FAF8F5] p-1.5 ring-1 ring-[#E8E2D9]">
                <button
                  type="button"
                  onClick={() => {
                    setActiveFlow('gateway');
                    setFormError(null);
                  }}
                  className={`flex-1 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                    activeFlow === 'gateway'
                      ? 'bg-[#14213D] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#14213D]'
                  }`}
                >
                  Card / UPI / Paytm Gateway
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFlow('challan');
                    setFormError(null);
                  }}
                  className={`flex-1 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                    activeFlow === 'challan'
                      ? 'bg-[#1B78B4] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#14213D]'
                  }`}
                >
                  Direct UPI / Bank Challan &amp; Upload Receipt
                </button>
              </div>
            )}

            {formError && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-rose-50 px-4 py-3 text-xs font-bold text-rose-800 ring-1 ring-rose-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {completedTx ? (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#14213D]">
                      {completedTx.challanNo
                        ? 'Challan & Receipt Submitted'
                        : 'Transaction Recorded & Digital Receipt'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Logged in the Society Transaction Ledger ({completedTx.status}).
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-dashed border-[#1B78B4] bg-[#FAF8F5] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E2D9] pb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B78B4] uppercase">
                      <Receipt className="h-4 w-4" />
                      Receipt #{completedTx.receiptNo}
                      {completedTx.challanNo ? ` • ${completedTx.challanNo}` : ''}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        completedTx.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {completedTx.status}
                    </span>
                  </div>
                  <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-slate-500">Donor Name</dt>
                      <dd className="font-bold text-[#14213D]">{completedTx.donorName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Channel &amp; Reference</dt>
                      <dd className="font-mono text-xs font-bold text-[#14213D]">
                        {completedTx.paymentChannel || completedTx.gateway} •{' '}
                        {completedTx.gatewayRef}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Designated Cause</dt>
                      <dd className="font-bold text-[#14213D]">{completedTx.cause}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">
                        {completedTx.mode === 'In-Kind' ? 'Items Pledged' : 'Amount'}
                      </dt>
                      <dd className="font-bold text-[#E85D1A]">
                        {completedTx.mode === 'In-Kind'
                          ? completedTx.inKindDetails || 'Essential Supplies'
                          : `₹${completedTx.amount.toLocaleString('en-IN')}`}
                      </dd>
                    </div>
                  </dl>

                  {completedTx.receiptDataUrl &&
                    completedTx.receiptDataUrl.startsWith('data:image') && (
                      <div className="mt-4">
                        <p className="text-xs font-semibold text-slate-500">
                          Uploaded Receipt Proof
                        </p>
                        <img
                          src={completedTx.receiptDataUrl}
                          alt="Uploaded payment receipt"
                          className="mt-1.5 max-h-40 rounded-xl border border-[#E8E2D9] object-contain"
                        />
                      </div>
                    )}

                  <p className="mt-4 text-[11px] text-slate-500">
                    Timestamp: {completedTx.createdAt} • PAN: {ORG_INFO.pan} • Reg. No:{' '}
                    {ORG_INFO.regNumber}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E8E2D9] bg-white px-4 py-2.5 text-sm font-bold text-[#14213D] hover:bg-[#FAF8F5]"
                  >
                    <Printer className="h-4 w-4" />
                    Print Receipt
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCompletedTx(null);
                      setUtrRef('');
                      setReceiptFileName('');
                      setReceiptDataUrl('');
                    }}
                    className="rounded-xl bg-[#14213D] px-5 py-2.5 text-sm font-bold text-white"
                  >
                    Make Another Contribution
                  </button>
                </div>
              </div>
            ) : activeFlow === 'gateway' ? (
              /* FLOW A: LIVE PAYTM GATEWAY (OR UNAVAILABLE NOTICE) */
              <form onSubmit={handleGatewayFormSubmit} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[#E85D1A] uppercase">
                      Online Payment Gateway
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#14213D]">
                      {mode} Contribution
                    </h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                      gatewayAvailable
                        ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                        : 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>
                      {gatewayChecking
                        ? 'Checking Gateway...'
                        : gatewayAvailable
                        ? 'Paytm Live Gateway Ready'
                        : 'Gateway Not Configured'}
                    </span>
                  </span>
                </div>

                {/* Clear message if no gateway is present */}
                {!gatewayChecking && !gatewayAvailable && mode !== 'In-Kind' && (
                  <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <div className="space-y-2">
                        <p className="font-bold">Payment gateway is currently not available.</p>
                        <p className="leading-relaxed">
                          Live Card / Paytm checkout requires Merchant ID (<code>PAYTM_MID</code>)
                          and Merchant Key (<code>PAYTM_MERCHANT_KEY</code>) on the backend server.
                          You can donate immediately by scanning the <strong>UPI QR Code</strong> or
                          transferring to <strong>{bank.bankName}</strong> and uploading your
                          receipt.
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveFlow('challan')}
                          className="rounded-lg bg-amber-900 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-amber-800"
                        >
                          Switch to Direct UPI / Bank Challan &amp; Receipt Upload →
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {mode !== 'In-Kind' ? (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Select Amount (INR)
                    </label>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {['500', '1000', '2500', '5000'].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setAmount(preset)}
                          className={`rounded-xl py-2.5 text-sm font-bold transition ${
                            amount === preset
                              ? 'bg-[#14213D] text-white'
                              : 'bg-[#FAF8F5] text-slate-700 ring-1 ring-[#E8E2D9] hover:bg-[#EDF6FC]'
                          }`}
                        >
                          ₹{preset}
                        </button>
                      ))}
                    </div>
                    <input
                      type="number"
                      min="10"
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Or enter custom amount"
                      className="mt-2.5 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Items to Donate (Clothes, Books, Medicines, Sports Kits, etc.)
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={inKindItems}
                      onChange={(e) => setInKindItems(e.target.value)}
                      placeholder="e.g., 20 winter blankets and 30 school notebooks"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Specify Cause / Event
                  </label>
                  <select
                    value={cause}
                    onChange={(e) => setCause(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                  >
                    <option>Free Health Camps &amp; Medicines</option>
                    <option>Education Kits &amp; Student Sponsorship</option>
                    <option>South Bengal Health, Education &amp; Cultural Fair</option>
                    <option>Annual Clothes &amp; Winter Blanket Drive (2,024+ Target)</option>
                    <option>Orphanage &amp; Elderly Care Support</option>
                    <option>Youth Sports &amp; “Sob Peyechir Asor”</option>
                    <option>General Welfare Fund</option>
                  </select>
                </div>

                {mode === 'Tribute' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      In Honor / Memory Of
                    </label>
                    <input
                      type="text"
                      required
                      value={tributeName}
                      onChange={(e) => setTributeName(e.target.value)}
                      placeholder="Name of loved one"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Full Name</label>
                    <input
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Your Name"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Email</label>
                    <input
                      type="email"
                      required
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="Email for receipt"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Phone</label>
                    <input
                      type="tel"
                      required
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      placeholder="Mobile number"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={gatewayLoading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E85D1A] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#C8460C] disabled:opacity-60"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>
                    {mode === 'In-Kind'
                      ? 'Log In-Kind Pledge & Generate Receipt'
                      : gatewayLoading
                      ? 'Connecting to Paytm Gateway...'
                      : `Pay ₹${numericAmount.toLocaleString('en-IN')} via Paytm Gateway (Card / UPI)`}
                  </span>
                </button>
              </form>
            ) : (
              /* FLOW B: DIRECT UPI / BANK CHALLAN & RECEIPT UPLOAD */
              <form onSubmit={handleChallanSubmit} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[#1B78B4] uppercase">
                      Direct UPI Scan &amp; Bank Transfer Pathway
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#14213D]">
                      Donation Challan &amp; Receipt Upload
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#1B78B4] bg-[#EDF6FC] px-3 py-1.5 text-xs font-bold text-[#1B78B4] hover:bg-[#1B78B4] hover:text-white"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print Challan</span>
                  </button>
                </div>

                <div className="rounded-2xl border border-dashed border-[#1B78B4] bg-[#F8FBFE] p-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE6F2] pb-2">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#0F2942]">
                      <FileText className="h-4 w-4 text-[#1B78B4]" />
                      CHALLAN NO: <code className="text-[#E85D1A]">{challanNo}</code>
                    </span>
                    <span className="text-slate-500">PAN: {ORG_INFO.pan}</span>
                  </div>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    <div>
                      <p className="text-slate-500">Payee Society</p>
                      <p className="font-bold text-[#14213D]">{bank.accountName}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">
                        {bank.bankName} A/C &amp; IFSC
                      </p>
                      <p className="font-mono font-bold text-[#14213D]">
                        {bank.accountNumber} / {bank.ifsc}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Direct UPI ID</p>
                      <p className="break-all font-mono font-semibold text-[#1B78B4]">
                        {bank.upiId}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Challan Amount &amp; Cause</p>
                      <p className="font-bold text-[#E85D1A]">
                        ₹{numericAmount.toLocaleString('en-IN')} • {cause}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      How Did You Transfer?
                    </label>
                    <select
                      value={challanMethod}
                      onChange={(e) =>
                        setChallanMethod(
                          e.target.value as
                            | 'UPI QR Scan'
                            | 'ICICI Bank NEFT / IMPS'
                            | 'Branch Cash / Cheque Deposit'
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                    >
                      <option>UPI QR Scan</option>
                      <option>ICICI Bank NEFT / IMPS</option>
                      <option>Branch Cash / Cheque Deposit</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Amount Paid (INR)
                    </label>
                    <input
                      type="number"
                      min="10"
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      UTR / Transaction / Cheque Reference No.
                    </label>
                    <input
                      type="text"
                      value={utrRef}
                      onChange={(e) => setUtrRef(e.target.value)}
                      placeholder="e.g. UTR634491028812"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Cause</label>
                    <select
                      value={cause}
                      onChange={(e) => setCause(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                    >
                      <option>Free Health Camps &amp; Medicines</option>
                      <option>Education Kits &amp; Student Sponsorship</option>
                      <option>South Bengal Health, Education &amp; Cultural Fair</option>
                      <option>Annual Clothes &amp; Winter Blanket Drive (2,024+ Target)</option>
                      <option>Orphanage &amp; Elderly Care Support</option>
                      <option>Youth Sports &amp; “Sob Peyechir Asor”</option>
                      <option>General Welfare Fund</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Upload Payment Receipt / UPI Screenshot (Image or PDF, max 5 MB)
                  </label>
                  <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBE1F2] bg-[#FAF8F5] p-5 text-center transition hover:border-[#1B78B4] hover:bg-[#EDF6FC]">
                    <Upload className="h-6 w-6 text-[#1B78B4]" />
                    <span className="mt-2 text-xs font-bold text-[#14213D]">
                      {receiptFileName
                        ? `Selected: ${receiptFileName}`
                        : 'Click to upload screenshot or bank deposit slip'}
                    </span>
                    <span className="mt-0.5 text-[11px] text-slate-500">
                      PNG, JPG, WEBP, or PDF
                    </span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleReceiptFileChange}
                      className="hidden"
                    />
                  </label>

                  {receiptDataUrl && receiptDataUrl.startsWith('data:image') && (
                    <img
                      src={receiptDataUrl}
                      alt="Receipt preview"
                      className="mt-3 max-h-36 rounded-xl border border-[#E8E2D9] object-contain"
                    />
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Full Name</label>
                    <input
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Your Name"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Email</label>
                    <input
                      type="email"
                      required
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="Email"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Phone</label>
                    <input
                      type="tel"
                      required
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      placeholder="Phone"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B78B4] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#145B8A]"
                >
                  <Upload className="h-4 w-4" />
                  <span>Submit Challan &amp; Uploaded Receipt for Verification</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Live Admin-Configurable QR + Bank Details */}
          <div className="space-y-6 lg:col-span-5">
            <UpiQrCard amount={numericAmount} note={cause} />

            <div className="rounded-2xl border border-[#E8E2D9] bg-white p-6 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <Landmark className="h-5 w-5 text-[#1B78B4]" />
                <h3 className="font-display text-xl font-bold text-[#14213D]">
                  Bank Details (NEFT / IMPS / RTGS)
                </h3>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                {[
                  ['Account Name', bank.accountName],
                  ['Bank Name', bank.bankName],
                  ['Branch', bank.branch],
                  ['Account Number', bank.accountNumber],
                  ['IFSC Code', bank.ifsc],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF8F5] px-3.5 py-2.5 ring-1 ring-[#E8E2D9]"
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-slate-500 uppercase">{label}</p>
                      <p className="font-bold text-[#14213D]">{val}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue(label, val)}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#1B78B4] ring-1 ring-slate-200 hover:bg-[#EDF6FC]"
                    >
                      {copiedField === label ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedField === label ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Recent Transactions Strip */}
        <div className="mt-10 rounded-3xl border border-[#E8E2D9] bg-white p-6 shadow-2xs">
          <h3 className="font-display text-xl font-bold text-[#14213D]">
            Recent Transparency Ledger ({transactions.length} Recorded)
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {transactions.slice(0, 4).map((tx) => (
              <div
                key={tx.id}
                className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[#1B78B4]">{tx.gateway}</span>
                  <span className="font-bold text-[#E85D1A]">
                    {tx.amount > 0 ? `₹${tx.amount.toLocaleString('en-IN')}` : 'In-Kind'}
                  </span>
                </div>
                <p className="mt-1.5 font-bold text-[#14213D]">{tx.donorName}</p>
                <p className="mt-0.5 truncate text-slate-500">{tx.cause}</p>
                <p className="mt-1.5 text-[10px] font-semibold text-slate-400">
                  {tx.receiptNo} • {tx.status}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CSR Partnerships */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0F2942] p-8 text-white sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <span className="inline-block rounded-full bg-[#E85D1A] px-3 py-1 text-xs font-bold uppercase">
                Corporate Social Responsibility
              </span>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">CSR Partnerships</h2>
              <p className="text-sm leading-relaxed text-slate-200">
                We invite corporate entities to partner with us through CSR programs to create
                measurable, compliant community impact across South Bengal.
              </p>
              <ul className="grid gap-2.5 text-sm text-sky-100 sm:grid-cols-2">
                <li>• Fulfill CSR compliance with sustainable local impact</li>
                <li>• Receive official donation receipts &amp; impact reports</li>
                <li>• Public recognition at flagship events &amp; publications</li>
                <li>• Brand showcase on LED displays &amp; stalls at the Fair</li>
              </ul>
            </div>

            <div className="space-y-3 rounded-2xl bg-white/10 p-6 backdrop-blur-sm lg:col-span-4">
              <p className="text-xs font-bold tracking-wider text-sky-200 uppercase">
                CSR Collaboration Desk
              </p>
              <a
                href={`mailto:${siteContent.orgSettings.email}`}
                className="flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FF8C4C]"
              >
                <Mail className="h-4 w-4 text-[#FF8C4C]" />
                <span className="break-all">{siteContent.orgSettings.email}</span>
              </a>
              <a
                href={`tel:${siteContent.orgSettings.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FF8C4C]"
              >
                <Phone className="h-4 w-4 text-[#FF8C4C]" />
                <span>{siteContent.orgSettings.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
