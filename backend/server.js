const pa11y = require('pa11y');
const admin = require('firebase-admin');
const { v4: uuidv4 } = require('uuid');

// Initialize Firebase Admin (Native GCE Identity)
try {
    admin.initializeApp({
        credential: admin.credential.applicationDefault()
    });
    console.log('[FIREBASE] Admin SDK initialized successfully.');
} catch (error) {
    console.error('[CRITICAL] Firebase initialization failed:', error.message);
}

const db = admin.firestore();

const app = express();
const PORT = process.env.PORT || 8080;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// --- CONCURRENCY CONTROL ---
// Increased for upgraded server (originally 1 for e2-micro)
let activeScans = 0;
const MAX_CONCURRENT_SCANS = 3;

// --- UTILS ---
const isValidUrl = (string) => {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
};

// --- HANDLERS ---
app.post('/api/scan', async (req, res) => {
    const { url } = req.body;

    // 1. Validate Input
    if (!url || !isValidUrl(url)) {
        return res.status(400).json({ error: 'Invalid URL provided.' });
    }

    // 2. Check Concurrency Limit
    if (activeScans >= MAX_CONCURRENT_SCANS) {
        console.warn(`[REJECTED] Concurrency limit reached (${MAX_CONCURRENT_SCANS}). Rejected: ${url}`);
        return res.status(503).json({
            error: `Server is busy. Max concurrent scans (${MAX_CONCURRENT_SCANS}) reached.`,
            retryAfter: 30
        });
    }

    // 3. Increment Active Scans
    activeScans++;
    console.log(`[START] Scanning: ${url} (Active: ${activeScans})`);

    try {
        // 4. Run Scan (Pa11y + Puppeteer)
        // CRITICAL: Low-Memory Args for e2-micro
        const results = await pa11y(url, {
            chromeLaunchConfig: {
                args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage'
                    // '--single-process' removed for better stability on e2-medium
                ],
                // On e2-micro, we trust usage of internal chrome if installed via apt, 
                // but pa11y uses puppeteer's bundled chrome by default.
                // We'll rely on puppeteer's bundle for MVP simplicity.
            },
            timeout: 60000, // 60s timeout
        });

        // 5. Transform Results for MVP (Weighted Scoring: Critical = -5, Warning = -1)
        let calculatedScore = 100;
        const critical = [];
        const warnings = [];

        results.issues.forEach(issue => {
            if (issue.type === 'error') {
                calculatedScore -= 5;
                critical.push(issue);
            } else if (issue.type === 'warning') {
                calculatedScore -= 1;
                warnings.push(issue);
            }
        });

        // Ensure score floor
        const finalScore = Math.max(0, calculatedScore);

        const scanId = uuidv4();
        const summary = {
            id: scanId,
            url: results.documentTitle || url,
            score: finalScore,
            issueCount: results.issues.length,
            criticalCount: critical.length,
            warningCount: warnings.length,
            issues: {
                critical: critical.slice(0, 10),
                warnings: warnings.slice(0, 5)
            },
            rawIssues: results.issues,
            timestamp: admin.firestore.FieldValue.serverTimestamp()
        };

        // 6. Save to Firestore
        try {
            await db.collection('scans').doc(scanId).set(summary);
            console.log(`[FIRESTORE] Saved scan: ${scanId}`);
        } catch (dbError) {
            console.error('[FIRESTORE ERROR] Failed to save scan:', dbError.message);
            // We continue even if DB fails for MVP UX, but return error to logs
        }

        console.log(`[SUCCESS] Scanned ${url}. Score: ${finalScore}. ID: ${scanId}`);
        res.json(summary);

    } catch (error) {
        console.error(`[ERROR] Failed to scan ${url}:`, error.message);
        res.status(500).json({ error: 'Failed to scan URL.', details: error.message });
    } finally {
        // 6. Decrement Active Scans
        activeScans--;
        console.log(`[RELEASE] Scan finished for ${url}. (Active: ${activeScans})`);
    }
});
// --- PERSISTENCE ENDPOINTS ---

// Fetch specific report
app.get('/api/report/:scanId', async (req, res) => {
    const { scanId } = req.params;
    try {
        const doc = await db.collection('scans').doc(scanId).get();
        if (!doc.exists) {
            return res.status(404).json({ error: 'Report not found.' });
        }
        res.json(doc.data());
    } catch (error) {
        console.error(`[ERROR] Failed to fetch report ${scanId}:`, error.message);
        res.status(500).json({ error: 'Database access error.' });
    }
});

// Capture Lead
app.post('/api/lead', async (req, res) => {
    const { email, scanId } = req.body;

    if (!email || !email.includes('@')) {
        return res.status(400).json({ error: 'Valid email required.' });
    }

    try {
        const leadData = {
            email,
            scanId: scanId || 'anonymous',
            timestamp: admin.firestore.FieldValue.serverTimestamp(),
            source: 'compliance-scanner-mvp'
        };

        const docRef = await db.collection('leads').add(leadData);
        console.log(`[FIRESTORE] New Lead Captured: ${email} (ID: ${docRef.id})`);
        res.status(201).json({ success: true, leadId: docRef.id });
    } catch (error) {
        console.error('[FIRESTORE ERROR] Failed to save lead:', error.message);
        res.status(500).json({ error: 'Failed to capture lead. Please try again later.' });
    }
});

// --- HEALTH CHECK ---
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        activeScans,
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});
// --- START ---
app.listen(PORT, () => {
    console.log(`Web Compliance Scanner Backend running on port ${PORT}`);
    console.log(`Infrastructure: e2-medium | Max Concurrency: ${MAX_CONCURRENT_SCANS}`);
});
