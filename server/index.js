import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const TX_FILE = path.join(DATA_DIR, 'transactions.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

if (!fs.existsSync(TX_FILE)) {
  fs.writeFileSync(TX_FILE, JSON.stringify([], null, 2));
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '12mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(UPLOADS_DIR));

const PORT = Number(process.env.PORT) || 5000;
const PAYTM_MID = process.env.PAYTM_MID || '';
const PAYTM_MERCHANT_KEY = process.env.PAYTM_MERCHANT_KEY || '';
const PAYTM_WEBSITE = process.env.PAYTM_WEBSITE || 'WEBSTAGING';
const PAYTM_ENV = process.env.PAYTM_ENV === 'production' ? 'production' : 'staging';
const PAYTM_HOST =
  PAYTM_ENV === 'production' ? 'securegw.paytm.in' : 'securegw-stage.paytm.in';
const PAYTM_CALLBACK_URL =
  process.env.PAYTM_CALLBACK_URL || `http://localhost:${PORT}/api/paytm/callback`;

const isPaytmConfigured =
  Boolean(PAYTM_MID && PAYTM_MERCHANT_KEY) &&
  !PAYTM_MID.includes('YOUR_PAYTM') &&
  !PAYTM_MERCHANT_KEY.includes('YOUR_PAYTM');

// Supabase Server Client (prefers service_role secret key, falls back to anon key)
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY ||
  '';
const supabase = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

function readTransactions() {
  try {
    return JSON.parse(fs.readFileSync(TX_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

function writeTransactions(list) {
  fs.writeFileSync(TX_FILE, JSON.stringify(list, null, 2));
}

async function saveTransactionToSupabase(record) {
  if (!supabase) return;
  try {
    await supabase.from('transactions').upsert({
      id: record.id,
      receipt_no: record.receiptNo,
      challan_no: record.challanNo || null,
      gateway: record.gateway,
      payment_channel: record.paymentChannel || null,
      gateway_ref: record.gatewayRef,
      donor_name: record.donorName,
      donor_email: record.donorEmail || '',
      donor_phone: record.donorPhone || '',
      mode: record.mode,
      cause: record.cause,
      amount: record.amount || 0,
      receipt_file_name: record.receiptFileName || null,
      receipt_url: record.receiptUrl || null,
      status: record.status,
    });
  } catch (err) {
    console.warn('Supabase transaction sync error:', err);
  }
}

// Paytm AES-128-CBC + SHA-256 checksum generator
function generatePaytmSignature(bodyString, merchantKey) {
  const salt = crypto.randomBytes(4).toString('hex').slice(0, 4);
  const hash = crypto
    .createHash('sha256')
    .update(`${bodyString}|${salt}`)
    .digest('hex');
  const encrypted = `${hash}${salt}`;
  const iv = '@@@@&&&&####$$$$';
  const cipherKey = Buffer.from(merchantKey.padEnd(16, '0').slice(0, 16), 'utf8');
  const cipher = crypto.createCipheriv('aes-128-cbc', cipherKey, iv);
  let checksum = cipher.update(encrypted, 'utf8', 'base64');
  checksum += cipher.final('base64');
  return checksum;
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    paytmConfigured: isPaytmConfigured,
    paytmEnv: PAYTM_ENV,
    paytmHost: PAYTM_HOST,
    supabaseConnected: Boolean(supabase),
    upiId: 'MSDURGAPURARADHASOCIALWELFARESOCIETY.eazypay@icici',
  });
});

app.get('/api/transactions', async (_req, res) => {
  if (supabase) {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) {
      return res.json({ ok: true, source: 'supabase', transactions: data });
    }
  }
  return res.json({ ok: true, source: 'local', transactions: readTransactions() });
});

// Initiate Paytm transaction (Card / UPI / Wallet / NetBanking)
app.post('/api/paytm/initiate', async (req, res) => {
  const { amount, donorName, donorEmail, donorPhone, cause, mode } = req.body || {};
  const numericAmount = Number(amount) || 0;

  if (!isPaytmConfigured) {
    return res.status(503).json({
      ok: false,
      available: false,
      message: 'Payment gateway is currently not available.',
    });
  }

  if (numericAmount < 10) {
    return res.status(400).json({ ok: false, message: 'Minimum monetary amount is ₹10.' });
  }

  const orderId = `DASWS_${Date.now()}`;

  try {
    const paytmBody = {
      requestType: 'Payment',
      mid: PAYTM_MID,
      websiteName: PAYTM_WEBSITE,
      orderId,
      callbackUrl: PAYTM_CALLBACK_URL,
      txnAmount: { value: numericAmount.toFixed(2), currency: 'INR' },
      userInfo: {
        custId: donorEmail || `CUST_${Date.now()}`,
        email: donorEmail,
        mobile: donorPhone,
        firstName: donorName,
      },
    };
    const signature = generatePaytmSignature(JSON.stringify(paytmBody), PAYTM_MERCHANT_KEY);
    const response = await fetch(
      `https://${PAYTM_HOST}/theia/api/v1/initiateTransaction?mid=${encodeURIComponent(
        PAYTM_MID
      )}&orderId=${encodeURIComponent(orderId)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          body: paytmBody,
          head: { signature },
        }),
      }
    );
    const data = await response.json();
    const txnToken = data?.body?.txnToken;

    if (!txnToken) {
      return res.status(502).json({
        ok: false,
        available: true,
        message: data?.body?.resultInfo?.resultMsg || 'Unable to obtain Paytm txnToken.',
        raw: data,
      });
    }

    const list = readTransactions();
    const record = {
      id: `tx-${Date.now()}`,
      receiptNo: `DASWS-${new Date().getFullYear()}-${String(1010 + list.length)}`,
      gateway: 'Paytm / Card & UPI',
      paymentChannel: 'Paytm JS Checkout',
      gatewayRef: orderId,
      donorName: donorName || 'Donor',
      donorEmail: donorEmail || '',
      donorPhone: donorPhone || '',
      mode: mode || 'Monetary',
      cause: cause || 'General Welfare Fund',
      amount: numericAmount,
      status: 'Pending Verification',
      createdAt: new Date().toISOString(),
    };
    list.unshift(record);
    writeTransactions(list);
    await saveTransactionToSupabase(record);

    return res.json({
      ok: true,
      available: true,
      mode: 'paytm-live',
      mid: PAYTM_MID,
      host: PAYTM_HOST,
      orderId,
      txnToken,
      amount: numericAmount.toFixed(2),
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      available: false,
      message: 'Failed to reach Paytm Gateway.',
      error: err instanceof Error ? err.message : String(err),
    });
  }
});

// Paytm Callback + Server-to-Server Order Status Verification
app.post('/api/paytm/callback', async (req, res) => {
  if (!isPaytmConfigured) {
    return res.status(503).send('Payment gateway is currently not available.');
  }

  const orderId = req.body?.ORDERID;
  if (!orderId) {
    return res.status(400).send('Missing ORDERID');
  }

  try {
    const statusBody = { mid: PAYTM_MID, orderId };
    const signature = generatePaytmSignature(JSON.stringify(statusBody), PAYTM_MERCHANT_KEY);
    const verifyResp = await fetch(`https://${PAYTM_HOST}/v3/order/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ body: statusBody, head: { signature } }),
    });
    const verifyData = await verifyResp.json();
    const resultStatus = verifyData?.body?.resultInfo?.resultStatus;
    const txnId = verifyData?.body?.txnId || orderId;

    const finalStatus =
      resultStatus === 'TXN_SUCCESS'
        ? 'Completed'
        : resultStatus === 'PENDING'
        ? 'Pending Verification'
        : 'Failed';

    const list = readTransactions().map((t) =>
      t.gatewayRef === orderId ? { ...t, status: finalStatus, gatewayRef: txnId } : t
    );
    writeTransactions(list);

    if (supabase) {
      await supabase
        .from('transactions')
        .update({ status: finalStatus, gateway_ref: txnId })
        .eq('gateway_ref', orderId);
    }

    return res.redirect(
      `/?paymentStatus=${encodeURIComponent(finalStatus)}&orderId=${encodeURIComponent(orderId)}`
    );
  } catch {
    return res.status(500).send('Callback verification failed');
  }
});

// Save Challan + Uploaded Receipt (UPI QR / Bank Transfer)
app.post('/api/transactions/challan', async (req, res) => {
  const {
    challanNo,
    gateway,
    paymentChannel,
    gatewayRef,
    donorName,
    donorEmail,
    donorPhone,
    mode,
    cause,
    amount,
    receiptFileName,
    receiptDataUrl,
  } = req.body || {};

  let savedFilePath = '';
  if (receiptDataUrl && typeof receiptDataUrl === 'string' && receiptDataUrl.includes(',')) {
    const [meta, base64Data] = receiptDataUrl.split(',');
    const ext = meta.includes('pdf') ? 'pdf' : meta.includes('png') ? 'png' : 'jpg';
    const mimeType = meta.match(/data:([^;]+);/)?.[1] || 'application/octet-stream';
    const safeFile = `${challanNo || `CHALLAN-${Date.now()}`}.${ext}`.replace(
      /[^a-zA-Z0-9._-]/g,
      '_'
    );
    const buffer = Buffer.from(base64Data, 'base64');

    fs.writeFileSync(path.join(UPLOADS_DIR, safeFile), buffer);
    savedFilePath = `/uploads/${safeFile}`;

    if (supabase) {
      const { error: upErr } = await supabase.storage
        .from('receipts')
        .upload(safeFile, buffer, { contentType: mimeType, upsert: true });
      if (!upErr) {
        const { data: pubUrl } = supabase.storage.from('receipts').getPublicUrl(safeFile);
        if (pubUrl?.publicUrl) savedFilePath = pubUrl.publicUrl;
      }
    }
  }

  const list = readTransactions();
  const record = {
    id: `tx-${Date.now()}`,
    receiptNo: `DASWS-${new Date().getFullYear()}-${String(1010 + list.length)}`,
    challanNo: challanNo || `CHL-${Date.now().toString().slice(-6)}`,
    gateway: gateway || 'Challan & Receipt',
    paymentChannel: paymentChannel || 'UPI Scan / Bank Transfer',
    gatewayRef: gatewayRef || `UTR-${Date.now().toString().slice(-8)}`,
    donorName: donorName || 'Donor',
    donorEmail: donorEmail || '',
    donorPhone: donorPhone || '',
    mode: mode || 'Monetary',
    cause: cause || 'General Welfare Fund',
    amount: Number(amount) || 0,
    receiptFileName: receiptFileName || '',
    receiptUrl: savedFilePath,
    status: 'Pending Verification',
    createdAt: new Date().toISOString(),
  };

  list.unshift(record);
  writeTransactions(list);
  await saveTransactionToSupabase(record);

  res.json({ ok: true, transaction: record });
});

app.patch('/api/transactions/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};
  const list = readTransactions().map((t) => (t.id === id ? { ...t, status } : t));
  writeTransactions(list);
  if (supabase) {
    await supabase.from('transactions').update({ status }).eq('id', id);
  }
  res.json({ ok: true });
});

const distDir = path.join(ROOT_DIR, 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get(/^(?!\/api|\/uploads).*/, (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Aradhana NGO Payment & API Server running on port ${PORT}`);
});
