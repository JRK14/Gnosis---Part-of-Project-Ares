require('dotenv').config({ override: true });
const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');
const { OAuth2Client } = require('google-auth-library');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI;
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const oauthClient = new OAuth2Client(GOOGLE_CLIENT_ID);

const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS
    }
});

const otpStore = {}; // Memory store for OTPs: { email: { otp, expires } }

async function sendOTPEmail(email, otp) {
    const mailOptions = {
        from: `"Gnosis Login" <${EMAIL_USER}>`,
        to: email,
        subject: 'Your Gnosis Verification Code',
        html: `
            <div style="font-family: 'Outfit', sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px dashed rgba(109, 40, 217, 0.2); border-radius: 16px; background-color: #0b0c10; color: #ffffff;">
                <div style="text-align: center; margin-bottom: 20px;">
                    <h2 style="color: #a78bfa; margin: 0; font-size: 28px; letter-spacing: 1px;">Gnosis</h2>
                    <p style="color: #9ca3af; margin: 5px 0 0 0; font-size: 14px;">Secure Authentication System</p>
                </div>
                <p style="font-size: 16px; line-height: 1.6; color: #e5e7eb;">Hello,</p>
                <p style="font-size: 16px; line-height: 1.6; color: #e5e7eb;">To complete your login or registration, please enter the following 6-digit verification code on the authentication screen:</p>
                <div style="text-align: center; margin: 35px 0;">
                    <span style="font-size: 36px; font-weight: 700; letter-spacing: 6px; color: #ffffff; background: linear-gradient(135deg, #6d28d9, #4f46e5); padding: 14px 28px; border-radius: 12px; display: inline-block; box-shadow: 0 4px 15px rgba(109, 40, 217, 0.3); border: 1px solid rgba(255, 255, 255, 0.1);">${otp}</span>
                </div>
                <p style="font-size: 14px; color: #9ca3af; line-height: 1.6;">This code is valid for <strong>5 minutes</strong>. If you did not make this request, you can safely ignore this email.</p>
                <hr style="border: none; border-top: 1px solid rgba(255, 255, 255, 0.08); margin: 30px 0;" />
                <p style="font-size: 11px; color: #6b7280; text-align: center; margin: 0;">&copy; 2026 Gnosis. Built with Advanced Agentic Coding.</p>
            </div>
        `
    };
    await transporter.sendMail(mailOptions);
}

async function checkAndSendAttendanceWarning(email, courseName, attendancePct) {
    if (attendancePct >= 75) return;
    try {
        const mailOptions = {
            from: `"Gnosis Attendance Monitor" <${EMAIL_USER}>`,
            to: email,
            subject: `⚠️ Low Attendance Warning: ${courseName}`,
            html: `
                <div style="font-family: 'Outfit', sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px dashed rgba(239, 68, 68, 0.2); border-radius: 16px; background-color: #0b0c10; color: #ffffff;">
                    <div style="text-align: center; margin-bottom: 20px;">
                        <h2 style="color: #ef4444; margin: 0; font-size: 28px; letter-spacing: 1px;">Attendance Alert</h2>
                        <p style="color: #9ca3af; margin: 5px 0 0 0; font-size: 14px;">Gnosis Academic Tracking</p>
                    </div>
                    <p style="font-size: 16px; line-height: 1.6; color: #e5e7eb;">Hello,</p>
                    <p style="font-size: 16px; line-height: 1.6; color: #e5e7eb;">Your attendance in <strong>${courseName}</strong> has fallen below the required threshold of 75%.</p>
                    <div style="text-align: center; margin: 35px 0;">
                        <span style="font-size: 36px; font-weight: 700; color: #ef4444; background: rgba(239, 68, 68, 0.1); padding: 14px 28px; border-radius: 12px; display: inline-block; border: 1px solid rgba(239, 68, 68, 0.3);">
                            ${attendancePct}%
                        </span>
                    </div>
                    <p style="font-size: 14px; color: #f3f4f6; line-height: 1.6;">Please attend your upcoming classes to restore your attendance to at least 75% and avoid registration/exam eligibility issues.</p>
                    <hr style="border: none; border-top: 1px solid rgba(255, 255, 255, 0.08); margin: 30px 0;" />
                    <p style="font-size: 11px; color: #6b7280; text-align: center; margin: 0;">&copy; 2026 Gnosis. Built with Advanced Agentic Coding.</p>
                </div>
            `
        };
        await transporter.sendMail(mailOptions);
        console.log(`Low attendance warning email sent to ${email} for course ${courseName} (${attendancePct}%)`);
    } catch (e) {
        console.error('Failed to send attendance warning email:', e);
    }
}

async function sendExamCommencementEmail(email, examName, examDate, daysLeft) {
    const formattedDate = new Date(examDate).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const mailOptions = {
        from: `"Gnosis Academic Portal" <${EMAIL_USER}>`,
        to: email,
        subject: `⏰ Exam Reminder: ${examName} in ${daysLeft} days!`,
        html: `
            <div style="font-family: 'Outfit', sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid rgba(139, 92, 246, 0.2); border-radius: 16px; background-color: #ffffff; color: #1e293b; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);">
                <div style="text-align: center; margin-bottom: 24px; border-bottom: 1px solid #e2e8f0; padding-bottom: 20px;">
                    <div style="font-size: 24px; font-weight: 700; color: #4f46e5; display: inline-block;">Gnosis</div>
                    <div style="font-size: 14px; color: #64748b; margin-top: 4px;">Official Exam Schedule Alert</div>
                </div>
                <div style="background: linear-gradient(135deg, #e0e7ff, #eef2ff); border-left: 5px solid #4f46e5; padding: 20px; border-radius: 8px; margin-bottom: 24px;">
                    <h3 style="margin: 0; color: #4f46e5; font-size: 18px;">Upcoming Exam Alert!</h3>
                    <p style="margin: 8px 0 0 0; font-size: 15px; color: #312e81; line-height: 1.5;">
                        Your upcoming examination, <strong>${examName}</strong>, is scheduled to commence in exactly <strong>${daysLeft} day${daysLeft > 1 ? 's' : ''}</strong>.
                    </p>
                </div>
                <div style="margin-bottom: 24px;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 500; width: 140px;">Examination:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 600;">${examName}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 500;">Commencement:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #ef4444; font-weight: 600;">${formattedDate}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 500;">Time Remaining:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #4f46e5; font-weight: 600;">${daysLeft} Day${daysLeft > 1 ? 's' : ''}</td>
                        </tr>
                    </table>
                </div>
                <p style="font-size: 14px; line-height: 1.6; color: #475569;">
                    Please make sure your study schedules are aligned and you have met all attendance criteria (minimum 75% required to be eligible for exams). You can check your subject-wise attendance and bunk allowance directly in your Gnosis Student Portal under the <strong>Attendance</strong> section.
                </p>
                <div style="text-align: center; margin: 30px 0;">
                    <a href="http://localhost:5005" style="background-color: #4f46e5; color: #ffffff; padding: 12px 24px; border-radius: 30px; text-decoration: none; font-weight: 600; font-size: 15px; box-shadow: 0 4px 10px rgba(79, 70, 229, 0.2); display: inline-block;">Go to Student Portal</a>
                </div>
                <p style="font-size: 12px; color: #94a3b8; text-align: center; margin: 0; border-top: 1px solid #f1f5f9; padding-top: 20px;">
                    This is an automated system notification from Gnosis. Please do not reply directly to this email.
                </p>
            </div>
        `
    };
    return transporter.sendMail(mailOptions);
}

async function sendAcademicEventEmail(email, eventName, eventDate) {
    const formattedDate = new Date(eventDate).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const mailOptions = {
        from: `"Gnosis Academic Portal" <${EMAIL_USER}>`,
        to: email,
        subject: `🔔 Urgent Alert: ${eventName} starts tomorrow!`,
        html: `
            <div style="font-family: 'Outfit', sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid rgba(245, 158, 11, 0.2); border-radius: 16px; background-color: #ffffff; color: #1e293b; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);">
                <div style="text-align: center; margin-bottom: 24px; border-bottom: 1px solid #e2e8f0; padding-bottom: 20px;">
                    <div style="font-size: 24px; font-weight: 700; color: #d97706; display: inline-block;">Gnosis</div>
                    <div style="font-size: 14px; color: #64748b; margin-top: 4px;">Academic Registration Warning</div>
                </div>
                <div style="background: linear-gradient(135deg, #fef3c7, #fffbeb); border-left: 5px solid #d97706; padding: 20px; border-radius: 8px; margin-bottom: 24px;">
                    <h3 style="margin: 0; color: #d97706; font-size: 18px;">Registration Task Alert</h3>
                    <p style="margin: 8px 0 0 0; font-size: 15px; color: #78350f; line-height: 1.5;">
                        This is a quick reminder that the following academic calendar registration task begins tomorrow:
                    </p>
                </div>
                <div style="margin-bottom: 24px;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 500; width: 140px;">Task / Event:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 600;">${eventName}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 500;">Scheduled Date:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #ef4444; font-weight: 600;">${formattedDate} (Tomorrow)</td>
                        </tr>
                    </table>
                </div>
                <p style="font-size: 14px; line-height: 1.6; color: #475569;">
                    Ensure you complete this registration step promptly. You can view all upcoming and past events inside the <strong>Upcoming Events / Assignments</strong> panel on your student dashboard.
                </p>
                <div style="text-align: center; margin: 30px 0;">
                    <a href="http://localhost:5005" style="background-color: #d97706; color: #ffffff; padding: 12px 24px; border-radius: 30px; text-decoration: none; font-weight: 600; font-size: 15px; box-shadow: 0 4px 10px rgba(217, 119, 6, 0.2); display: inline-block;">Go to Student Portal</a>
                </div>
            </div>
        `
    };
    return transporter.sendMail(mailOptions);
}

async function checkAndSendExamReminders(email) {
    if (!email) return;
    const emailLower = email.toLowerCase();
    
    let customReminders = [];
    if (db) {
        try {
            customReminders = await db.collection('reminders').find({ email: emailLower }).toArray();
        } catch (e) {
            console.error('Failed to get custom reminders for email check:', e);
        }
    } else {
        customReminders = getLocalReminders().filter(r => r.email === emailLower);
    }
    
    const customExams = customReminders.filter(r => 
        (r.category === 'Exams' || r.category === 'Academic Calendar' || (r.text && r.text.toLowerCase().includes('exam'))) &&
        !r.completed
    ).map(r => ({
        id: r.id,
        name: r.text,
        date: r.date,
        type: 'custom'
    }));
    
    const academicExams = [
        { id: 'ac-8', name: "Continuous Assessment Test - I", date: "2026-08-08", type: 'academic' },
        { id: 'ac-24', name: "Continuous Assessment Test - II", date: "2026-09-25", type: 'academic' },
        { id: 'ac-35', name: "Final Assessment Test (FAT) for Laboratory Courses", date: "2026-10-26", type: 'academic' },
        { id: 'ac-49', name: "Final Assessment Test (FAT) for Theory Courses", date: "2026-11-12", type: 'academic' }
    ];
    
    const academicRegEvents = [
        { id: 'ac-1', name: 'Course Wish list Registration by students', date: '2026-05-29' },
        { id: 'ac-2', name: 'Course Allocation and Scheduling by Schools', date: '2026-06-01' },
        { id: 'ac-3', name: 'Mock Registration by Students', date: '2026-06-22' },
        { id: 'ac-4', name: 'Course Registration by Students', date: '2026-06-27' },
        { id: 'ac-6', name: 'Course Add/Drop option to students', date: '2026-07-06' },
        { id: 'ac-7', name: 'Last date for the payment of Re-registration fees', date: '2026-07-17' },
        { id: 'ac-17', name: 'Course Withdraw option for Students', date: '2026-08-31' },
        { id: 'ac-34', name: 'Last Instructional Day for Laboratory Courses', date: '2026-10-24' },
        { id: 'ac-40', name: 'Last Instructional Day for Theory Courses & Last date for assignment/project upload', date: '2026-11-03' },
        { id: 'ac-51', name: 'Commencement of Winter Semester 2026-2027 (Tentative)', date: '2026-12-02' }
    ];
    
    const allExams = [...academicExams, ...customExams];
    
    const today = new Date();
    today.setHours(0,0,0,0);
    
    let sentList = [];
    if (db) {
        try {
            sentList = await db.collection('sent_exam_reminders').find({ email: emailLower }).toArray();
        } catch (e) {
            console.error('Failed to get sent list from DB:', e);
        }
    } else {
        sentList = getLocalSentReminders();
    }
    
    // Check exams (7 days limit)
    for (const exam of allExams) {
        if (!exam.date) continue;
        const examDate = new Date(exam.date);
        examDate.setHours(0,0,0,0);
        
        const diffTime = examDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays > 0 && diffDays <= 7) {
            const alreadySent = sentList.some(s => s.email === emailLower && s.examId === exam.id && s.examDate === exam.date);
            if (!alreadySent) {
                try {
                    await sendExamCommencementEmail(emailLower, exam.name, exam.date, diffDays);
                    
                    const sentRecord = {
                        email: emailLower,
                        examId: exam.id,
                        examName: exam.name,
                        examDate: exam.date,
                        sentAt: new Date()
                    };
                    
                    if (db) {
                        await db.collection('sent_exam_reminders').insertOne(sentRecord);
                    } else {
                        const localSent = getLocalSentReminders();
                        localSent.push(sentRecord);
                        saveLocalSentReminders(localSent);
                    }
                    console.log(`[Exam Reminder] Sent email to ${emailLower} for ${exam.name} commencing on ${exam.date} (in ${diffDays} days).`);
                } catch (err) {
                    console.error(`[Exam Reminder] Failed to send email to ${emailLower}:`, err);
                }
            }
        }
    }

    // Check registration events (1 day limit)
    for (const reg of academicRegEvents) {
        if (!reg.date) continue;
        const regDate = new Date(reg.date);
        regDate.setHours(0,0,0,0);
        
        const diffTime = regDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays > 0 && diffDays <= 1) {
            const alreadySent = sentList.some(s => s.email === emailLower && s.examId === reg.id && s.examDate === reg.date);
            if (!alreadySent) {
                try {
                    await sendAcademicEventEmail(emailLower, reg.name, reg.date);
                    
                    const sentRecord = {
                        email: emailLower,
                        examId: reg.id,
                        examName: reg.name,
                        examDate: reg.date,
                        sentAt: new Date()
                    };
                    
                    if (db) {
                        await db.collection('sent_exam_reminders').insertOne(sentRecord);
                    } else {
                        const localSent = getLocalSentReminders();
                        localSent.push(sentRecord);
                        saveLocalSentReminders(localSent);
                    }
                    console.log(`[Reg Reminder] Sent email to ${emailLower} for ${reg.name} commencing on ${reg.date} (in ${diffDays} days).`);
                } catch (err) {
                    console.error(`[Reg Reminder] Failed to send email to ${emailLower}:`, err);
                }
            }
        }
    }
}

async function checkAllUsersForExamReminders() {
    console.log('[Exam Reminder Cron] Running periodic check...');
    try {
        let users = [];
        if (db) {
            users = await db.collection('users').find({ verified: true }).toArray();
        } else {
            users = getLocalUsers().filter(u => u.verified);
        }
        for (const user of users) {
            if (user.email) {
                await checkAndSendExamReminders(user.email);
            }
        }
        console.log('[Exam Reminder Cron] Finished periodic check.');
    } catch (e) {
        console.error('[Exam Reminder Cron] Error:', e);
    }
}

async function sendResetEmail(email, code) {
    const mailOptions = {
        from: `"Gnosis Login" <${EMAIL_USER}>`,
        to: email,
        subject: 'Reset your Gnosis Password',
        html: `
            <div style="font-family: 'Outfit', sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px dashed rgba(239, 68, 68, 0.2); border-radius: 16px; background-color: #0b0c10; color: #ffffff;">
                <div style="text-align: center; margin-bottom: 20px;">
                    <h2 style="color: #fca5a5; margin: 0; font-size: 28px; letter-spacing: 1px;">Gnosis</h2>
                    <p style="color: #9ca3af; margin: 5px 0 0 0; font-size: 14px;">Password Reset Request</p>
                </div>
                <p style="font-size: 16px; line-height: 1.6; color: #e5e7eb;">Hello,</p>
                <p style="font-size: 16px; line-height: 1.6; color: #e5e7eb;">We received a request to reset your password. Please use the following 6-digit reset code to choose a new password:</p>
                <div style="text-align: center; margin: 35px 0;">
                    <span style="font-size: 36px; font-weight: 700; letter-spacing: 6px; color: #ffffff; background: linear-gradient(135deg, #ef4444, #be123c); padding: 14px 28px; border-radius: 12px; display: inline-block; box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3); border: 1px solid rgba(255, 255, 255, 0.1);">${code}</span>
                </div>
                <p style="font-size: 14px; color: #9ca3af; line-height: 1.6;">This code is valid for <strong>10 minutes</strong>. If you did not request a password reset, please secure your account immediately.</p>
                <hr style="border: none; border-top: 1px solid rgba(255, 255, 255, 0.08); margin: 30px 0;" />
                <p style="font-size: 11px; color: #6b7280; text-align: center; margin: 0;">&copy; 2026 Gnosis. Built with Advanced Agentic Coding.</p>
            </div>
        `
    };
    await transporter.sendMail(mailOptions);
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Local database fallback file
const LOCAL_DB_FILE = path.join(__dirname, 'users.json');

function getLocalUsers() {
    if (!fs.existsSync(LOCAL_DB_FILE)) {
        fs.writeFileSync(LOCAL_DB_FILE, JSON.stringify([], null, 2));
    }
    try {
        return JSON.parse(fs.readFileSync(LOCAL_DB_FILE, 'utf8'));
    } catch (e) {
        return [];
    }
}

function saveLocalUsers(users) {
    fs.writeFileSync(LOCAL_DB_FILE, JSON.stringify(users, null, 2));
}

let db;

// Connect to MongoDB Atlas
async function connectDB() {
    if (!MONGODB_URI || MONGODB_URI.includes('<db_password>')) {
        console.error('\n⚠️  WARNING: Please update the MONGODB_URI in your .env file with your actual database password!\n');
        return;
    }

    try {
        const client = new MongoClient(MONGODB_URI);
        await client.connect();
        db = client.db('gnosis');
        console.log('✅ Connected successfully to MongoDB Atlas database: "gnosis"');
    } catch (err) {
        console.error('❌ MongoDB Connection Error:', err);
    }
}

// Authentication Endpoint (Login / Auto-Register)
app.post('/api/login', async (req, res) => {
    const { email, password, mode } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const authMode = mode || 'login';

    try {
        let user = null;
        let usersCollection = null;
        let localUsers = getLocalUsers();

        if (db) {
            usersCollection = db.collection('users');
            user = await usersCollection.findOne({ email: email.toLowerCase() });
        }

        // Secondary fallback to local JSON database if not found in MongoDB or if MongoDB not connected
        if (!user) {
            user = localUsers.find(u => u.email === email.toLowerCase());
        }

        if (authMode === 'signup') {
            if (user) {
                if (user.provider === 'google') {
                    return res.status(400).json({ success: false, message: 'Account already exists via Google. Please sign in with Google.' });
                }
                if (user.verified !== false) {
                    // If password matches, log them in directly (register to sign in)
                    if (user.password === password) {
                        return res.json({ success: true, requiresVerification: false, message: 'Signed in successfully!' });
                    }
                    return res.status(400).json({ success: false, message: 'Account already exists. Please sign in instead.' });
                } else {
                    // User exists but is unverified, trigger code resend
                    return triggerOTPVerification(email.toLowerCase(), res, 'Email unverified. A new verification code was sent.');
                }
            } else {
                // Register new user (unverified)
                const newUser = {
                    email: email.toLowerCase(),
                    password: password,
                    verified: false,
                    createdAt: new Date()
                };

                if (db) {
                    await usersCollection.insertOne(newUser);
                } else {
                    localUsers.push(newUser);
                    saveLocalUsers(localUsers);
                }

                return triggerOTPVerification(email.toLowerCase(), res, 'Account registered! Verification code sent.');
            }
        } else {
            // Sign in mode
            if (!user) {
                return res.status(400).json({ success: false, message: 'Account does not exist. Please create an account first.' });
            }
            if (user.provider === 'google') {
                return res.status(400).json({ success: false, message: 'This email is registered via Google. Please sign in with Google.' });
            }
            if (user.password !== password) {
                return res.status(401).json({ success: false, message: 'Incorrect password' });
            }
            if (user.verified === false) {
                return triggerOTPVerification(email.toLowerCase(), res, 'Email not verified. A verification code was sent.');
            }
            checkAndSendExamReminders(email.toLowerCase()).catch(err => console.error(err));
            return res.json({ success: true, requiresVerification: false, message: 'Signed in successfully!' });
        }
    } catch (err) {
        console.error('API /api/login Error:', err);
        return res.status(500).json({ success: false, message: 'An internal server error occurred' });
    }
});

// Helper function to send and record OTP
async function triggerOTPVerification(email, res, successMessage) {
    try {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expires = Date.now() + 5 * 60 * 1000;
        otpStore[email.toLowerCase()] = { otp, expires };

        await sendOTPEmail(email, otp);

        return res.json({
            success: true,
            requiresVerification: true,
            message: successMessage
        });
    } catch (err) {
        console.error('SMTP Email Error:', err);
        return res.status(500).json({ success: false, message: 'Failed to send verification email. Please try again.' });
    }
}

// Verify OTP Endpoint
app.post('/api/verify-otp', async (req, res) => {
    const { email, code } = req.body;

    if (!email || !code) {
        return res.status(400).json({ success: false, message: 'Email and verification code are required' });
    }

    const record = otpStore[email.toLowerCase()];

    if (!record) {
        return res.status(400).json({ success: false, message: 'No verification code sent or session expired. Please sign in again.' });
    }

    if (Date.now() > record.expires) {
        delete otpStore[email.toLowerCase()];
        return res.status(400).json({ success: false, message: 'Verification code has expired. Please request a new one.' });
    }

    if (record.otp !== code) {
        return res.status(400).json({ success: false, message: 'Incorrect verification code. Please try again.' });
    }

    // Clear the OTP session
    delete otpStore[email.toLowerCase()];

    // Trigger check for successful verification / login
    checkAndSendExamReminders(email.toLowerCase()).catch(err => console.error(err));

    // Mark user as verified in Database
    if (!db) {
        try {
            const users = getLocalUsers();
            const user = users.find(u => u.email === email.toLowerCase());
            if (user) {
                user.verified = true;
                saveLocalUsers(users);
            }
        } catch (e) {
            console.error('Failed to verify user in Local DB:', e);
        }
    } else {
        try {
            const usersCollection = db.collection('users');
            await usersCollection.updateOne({ email: email.toLowerCase() }, { $set: { verified: true } });
        } catch (e) {
            console.error('Failed to verify user in MongoDB:', e);
        }
    }

    return res.json({
        success: true,
        message: 'Signed in successfully!',
        user: { email: email.toLowerCase() }
    });
});

// Google OAuth Client Config Endpoint
app.get('/api/config', (req, res) => {
    res.json({ googleClientId: GOOGLE_CLIENT_ID || '' });
});

// Google Authentication Endpoint
app.post('/api/google-login', async (req, res) => {
    const { token, isMock, email: mockEmail, name: mockName } = req.body;

    let email, name;

    if (isMock) {
        if (!mockEmail) {
            return res.status(400).json({ success: false, message: 'Mock email is required' });
        }
        email = mockEmail.toLowerCase();
        name = mockName || email.split('@')[0];
    } else {
        if (!token) {
            return res.status(400).json({ success: false, message: 'Google ID token is required' });
        }
        try {
            // Verify the ID token with Google's API
            const ticket = await oauthClient.verifyIdToken({
                idToken: token,
                audience: GOOGLE_CLIENT_ID
            });
            const payload = ticket.getPayload();
            email = payload.email.toLowerCase();
            name = payload.name;
        } catch (err) {
            console.error('Google Sign-In Verification Error:', err);
            return res.status(401).json({ success: false, message: 'Invalid Google ID token verification' });
        }
    }

    try {
        // Upsert user in database
        if (db) {
            const usersCollection = db.collection('users');
            let user = await usersCollection.findOne({ email });
            if (!user) {
                user = {
                    email,
                    name,
                    createdAt: new Date(),
                    provider: 'google',
                    verified: true
                };
                await usersCollection.insertOne(user);
            } else {
                // Keep verified flag updated
                await usersCollection.updateOne({ email }, { $set: { verified: true } });
            }
            checkAndSendExamReminders(email).catch(err => console.error(err));
            return res.json({ success: true, user: { email, name }, message: isMock ? 'Signed in via Mock Google!' : 'Signed in via Google!' });
        } else {
            // Local JSON DB fallback
            const users = getLocalUsers();
            let user = users.find(u => u.email === email);
            if (!user) {
                user = {
                    email,
                    name,
                    createdAt: new Date(),
                    provider: 'google',
                    verified: true
                };
                users.push(user);
                saveLocalUsers(users);
            } else {
                user.verified = true;
                saveLocalUsers(users);
            }
            checkAndSendExamReminders(email).catch(err => console.error(err));
            return res.json({ success: true, user: { email, name }, message: isMock ? 'Signed in via Mock Google (Local DB Fallback)!' : 'Signed in via Google (Local DB Fallback)!' });
        }
    } catch (err) {
        console.error('Database Error during Google login:', err);
        return res.status(500).json({ success: false, message: 'Internal server error during Google login' });
    }
});

// Local reminders fallback file
const LOCAL_REMINDERS_FILE = path.join(__dirname, 'reminders.json');
const LOCAL_SENT_REMINDERS_FILE = path.join(__dirname, 'sent_exam_reminders.json');

function getLocalSentReminders() {
    if (!fs.existsSync(LOCAL_SENT_REMINDERS_FILE)) {
        fs.writeFileSync(LOCAL_SENT_REMINDERS_FILE, JSON.stringify([], null, 2));
    }
    try { return JSON.parse(fs.readFileSync(LOCAL_SENT_REMINDERS_FILE, 'utf8')); }
    catch (e) { return []; }
}
function saveLocalSentReminders(data) {
    fs.writeFileSync(LOCAL_SENT_REMINDERS_FILE, JSON.stringify(data, null, 2));
}

function getLocalReminders() {
    if (!fs.existsSync(LOCAL_REMINDERS_FILE)) {
        fs.writeFileSync(LOCAL_REMINDERS_FILE, JSON.stringify([], null, 2));
    }
    try {
        return JSON.parse(fs.readFileSync(LOCAL_REMINDERS_FILE, 'utf8'));
    } catch (e) {
        return [];
    }
}

function saveLocalReminders(reminders) {
    fs.writeFileSync(LOCAL_REMINDERS_FILE, JSON.stringify(reminders, null, 2));
}

// GET Reminders
app.get('/api/reminders', async (req, res) => {
    const { email } = req.query;
    if (!email) {
        return res.status(400).json({ success: false, message: 'Email is required' });
    }

    if (!db) {
        try {
            const reminders = getLocalReminders();
            const userReminders = reminders.filter(r => r.email === email.toLowerCase());
            return res.json({ success: true, reminders: userReminders });
        } catch (e) {
            return res.status(500).json({ success: false, message: 'Failed to retrieve reminders' });
        }
    }

    try {
        const remindersCollection = db.collection('reminders');
        const userReminders = await remindersCollection.find({ email: email.toLowerCase() }).toArray();
        return res.json({ success: true, reminders: userReminders });
    } catch (e) {
        return res.status(500).json({ success: false, message: 'Failed to retrieve reminders' });
    }
});

// POST Reminder (Calendar Event)
app.post('/api/reminders', async (req, res) => {
    const { id, email, text, date, category, time, duration, allDay, completed, slot, subject, previousMarks, remarks } = req.body;
    if (!email || !text) {
        return res.status(400).json({ success: false, message: 'Email and event text are required' });
    }

    const newReminder = {
        id: id || Date.now().toString(),
        email: email.toLowerCase(),
        text,
        date: date || new Date().toISOString().split('T')[0], // yyyy-mm-dd
        completed: completed === true || completed === 'true',
        category: category || 'Personal',
        time: time || '',
        duration: duration ? parseInt(duration) : 60,
        allDay: allDay === true || allDay === 'true',
        slot: slot || '',
        subject: subject || '',
        previousMarks: previousMarks || '',
        remarks: remarks || '',
        createdAt: new Date()
    };

    if (!db) {
        try {
            const reminders = getLocalReminders();
            reminders.push(newReminder);
            saveLocalReminders(reminders);
            return res.json({ success: true, reminder: newReminder });
        } catch (e) {
            return res.status(500).json({ success: false, message: 'Failed to save event' });
        }
    }

    try {
        const remindersCollection = db.collection('reminders');
        await remindersCollection.insertOne(newReminder);
        return res.json({ success: true, reminder: newReminder });
    } catch (e) {
        return res.status(500).json({ success: false, message: 'Failed to save event' });
    }
});

// PATCH Reminder (Toggle completed status / Edit full fields)
app.patch('/api/reminders/:id', async (req, res) => {
    const { id } = req.params;
    const { completed, subject, previousMarks, remarks, text, date, category, time, duration, allDay } = req.body;

    if (!db) {
        try {
            const reminders = getLocalReminders();
            const reminder = reminders.find(r => r.id === id);
            if (!reminder) {
                return res.status(404).json({ success: false, message: 'Reminder not found' });
            }
            if (completed !== undefined) reminder.completed = completed === true || completed === 'true';
            if (subject !== undefined) reminder.subject = subject;
            if (previousMarks !== undefined) reminder.previousMarks = previousMarks;
            if (remarks !== undefined) reminder.remarks = remarks;
            if (text !== undefined) reminder.text = text;
            if (date !== undefined) reminder.date = date;
            if (category !== undefined) reminder.category = category;
            if (time !== undefined) reminder.time = time;
            if (duration !== undefined) reminder.duration = parseInt(duration);
            if (allDay !== undefined) reminder.allDay = allDay === true || allDay === 'true';
            saveLocalReminders(reminders);
            return res.json({ success: true, reminder });
        } catch (e) {
            return res.status(500).json({ success: false, message: 'Failed to update reminder' });
        }
    }

    try {
        const updateFields = {};
        if (completed !== undefined) updateFields.completed = completed === true || completed === 'true';
        if (subject !== undefined) updateFields.subject = subject;
        if (previousMarks !== undefined) updateFields.previousMarks = previousMarks;
        if (remarks !== undefined) updateFields.remarks = remarks;
        if (text !== undefined) updateFields.text = text;
        if (date !== undefined) updateFields.date = date;
        if (category !== undefined) updateFields.category = category;
        if (time !== undefined) updateFields.time = time;
        if (duration !== undefined) updateFields.duration = parseInt(duration);
        if (allDay !== undefined) updateFields.allDay = allDay === true || allDay === 'true';

        const remindersCollection = db.collection('reminders');
        const result = await remindersCollection.findOneAndUpdate(
            { id: id },
            { $set: updateFields },
            { returnDocument: 'after' }
        );
        if (!result) {
            return res.status(404).json({ success: false, message: 'Reminder not found' });
        }
        return res.json({ success: true, reminder: result });
    } catch (e) {
        return res.status(500).json({ success: false, message: 'Failed to update reminder' });
    }
});

// DELETE Reminder
app.delete('/api/reminders/:id', async (req, res) => {
    const { id } = req.params;

    if (!db) {
        try {
            let reminders = getLocalReminders();
            const initialLength = reminders.length;
            reminders = reminders.filter(r => r.id !== id);
            if (reminders.length === initialLength) {
                return res.status(404).json({ success: false, message: 'Reminder not found' });
            }
            saveLocalReminders(reminders);
            return res.json({ success: true, message: 'Reminder deleted' });
        } catch (e) {
            return res.status(500).json({ success: false, message: 'Failed to delete reminder' });
        }
    }

    try {
        const remindersCollection = db.collection('reminders');
        const result = await remindersCollection.deleteOne({ id: id });
        if (result.deletedCount === 0) {
            return res.status(404).json({ success: false, message: 'Reminder not found' });
        }
        return res.json({ success: true, message: 'Reminder deleted' });
    } catch (e) {
        return res.status(500).json({ success: false, message: 'Failed to delete reminder' });
    }
});

const resetStore = {}; // Memory store for reset codes: { email: { code, expires } }

// Forgot Password Endpoint
app.post('/api/forgot-password', async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ success: false, message: 'Email is required' });
    }

    let userExists = false;

    if (!db) {
        const users = getLocalUsers();
        const user = users.find(u => u.email === email.toLowerCase());
        if (user && user.verified) {
            userExists = true;
        }
    } else {
        try {
            const usersCollection = db.collection('users');
            const user = await usersCollection.findOne({ email: email.toLowerCase() });
            if (user && user.verified) {
                userExists = true;
            }
        } catch (e) {
            console.error('Database Error:', e);
        }
    }

    if (!userExists) {
        return res.status(400).json({ success: false, message: 'Verified account with this email does not exist.' });
    }

    try {
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        resetStore[email.toLowerCase()] = { code, expires: Date.now() + 10 * 60 * 1000 };

        await sendResetEmail(email, code);

        return res.json({ success: true, message: 'Password reset code sent to your email.' });
    } catch (err) {
        console.error('Reset Email SMTP Error:', err);
        return res.status(500).json({ success: false, message: 'Failed to send reset email. Please try again.' });
    }
});

// Reset Password Endpoint
app.post('/api/reset-password', async (req, res) => {
    const { email, code, newPassword } = req.body;
    if (!email || !code || !newPassword) {
        return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    const record = resetStore[email.toLowerCase()];
    if (!record) {
        return res.status(400).json({ success: false, message: 'No reset request found or session expired.' });
    }

    if (Date.now() > record.expires) {
        delete resetStore[email.toLowerCase()];
        return res.status(400).json({ success: false, message: 'Reset code has expired.' });
    }

    if (record.code !== code) {
        return res.status(400).json({ success: false, message: 'Incorrect reset code.' });
    }

    // Success: Update Password
    if (!db) {
        try {
            const users = getLocalUsers();
            const user = users.find(u => u.email === email.toLowerCase());
            if (user) {
                user.password = newPassword;
                saveLocalUsers(users);
            }
        } catch (e) {
            return res.status(500).json({ success: false, message: 'Failed to reset password.' });
        }
    } else {
        try {
            const usersCollection = db.collection('users');
            await usersCollection.updateOne({ email: email.toLowerCase() }, { $set: { password: newPassword } });
        } catch (e) {
            return res.status(500).json({ success: false, message: 'Failed to reset password.' });
        }
    }

    // Clear reset session
    delete resetStore[email.toLowerCase()];

    return res.json({ success: true, message: 'Password reset successfully! You can now log in.' });
});


// ========================================================
// COURSES & SEMESTERS API
// ========================================================

const LOCAL_SEMESTERS_FILE = path.join(__dirname, 'semesters.json');
const LOCAL_COURSES_FILE = path.join(__dirname, 'courses.json');
const LOCAL_ASSIGNMENTS_FILE = path.join(__dirname, 'assignments.json');

function getLocalAssignments() {
    if (!fs.existsSync(LOCAL_ASSIGNMENTS_FILE)) {
        fs.writeFileSync(LOCAL_ASSIGNMENTS_FILE, JSON.stringify([], null, 2));
    }
    try { return JSON.parse(fs.readFileSync(LOCAL_ASSIGNMENTS_FILE, 'utf8')); }
    catch (e) { return []; }
}
function saveLocalAssignments(data) { fs.writeFileSync(LOCAL_ASSIGNMENTS_FILE, JSON.stringify(data, null, 2)); }

function getLocalSemesters() {
    if (!fs.existsSync(LOCAL_SEMESTERS_FILE)) {
        fs.writeFileSync(LOCAL_SEMESTERS_FILE, JSON.stringify([], null, 2));
    }
    try { return JSON.parse(fs.readFileSync(LOCAL_SEMESTERS_FILE, 'utf8')); }
    catch (e) { return []; }
}
function saveLocalSemesters(data) { fs.writeFileSync(LOCAL_SEMESTERS_FILE, JSON.stringify(data, null, 2)); }

function getLocalCourses() {
    if (!fs.existsSync(LOCAL_COURSES_FILE)) {
        fs.writeFileSync(LOCAL_COURSES_FILE, JSON.stringify([], null, 2));
    }
    try { return JSON.parse(fs.readFileSync(LOCAL_COURSES_FILE, 'utf8')); }
    catch (e) { return []; }
}
function saveLocalCourses(data) { fs.writeFileSync(LOCAL_COURSES_FILE, JSON.stringify(data, null, 2)); }

// --- SEMESTERS ---

// GET all semesters for a user
app.get('/api/semesters', async (req, res) => {
    const { email } = req.query;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });

    try {
        if (db) {
            const semesters = await db.collection('semesters').find({ email: email.toLowerCase() }).sort({ createdAt: 1 }).toArray();
            return res.json({ success: true, semesters });
        } else {
            const all = getLocalSemesters();
            const userSemesters = all.filter(s => s.email === email.toLowerCase());
            return res.json({ success: true, semesters: userSemesters });
        }
    } catch (e) {
        console.error('GET /api/semesters error:', e);
        return res.status(500).json({ success: false, message: 'Failed to retrieve semesters' });
    }
});

// POST create a new semester
app.post('/api/semesters', async (req, res) => {
    const { email, name, year, isCurrent } = req.body;
    if (!email || !name) return res.status(400).json({ success: false, message: 'Email and semester name are required' });

    const newSemester = {
        id: Date.now().toString(),
        email: email.toLowerCase(),
        name,
        year: year || '',
        isCurrent: isCurrent === true,
        createdAt: new Date()
    };

    try {
        if (db) {
            // If marking as current, unset all others first
            if (newSemester.isCurrent) {
                await db.collection('semesters').updateMany(
                    { email: email.toLowerCase() },
                    { $set: { isCurrent: false } }
                );
            }
            await db.collection('semesters').insertOne(newSemester);
        } else {
            const all = getLocalSemesters();
            if (newSemester.isCurrent) {
                all.forEach(s => { if (s.email === email.toLowerCase()) s.isCurrent = false; });
            }
            all.push(newSemester);
            saveLocalSemesters(all);
        }
        return res.json({ success: true, semester: newSemester });
    } catch (e) {
        console.error('POST /api/semesters error:', e);
        return res.status(500).json({ success: false, message: 'Failed to create semester' });
    }
});

// PUT update a semester
app.put('/api/semesters/:id', async (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    try {
        if (db) {
            if (updates.isCurrent && updates.email) {
                await db.collection('semesters').updateMany(
                    { email: updates.email.toLowerCase() },
                    { $set: { isCurrent: false } }
                );
            }
            const result = await db.collection('semesters').findOneAndUpdate(
                { id },
                { $set: updates },
                { returnDocument: 'after' }
            );
            if (!result) return res.status(404).json({ success: false, message: 'Semester not found' });
            return res.json({ success: true, semester: result });
        } else {
            const all = getLocalSemesters();
            const sem = all.find(s => s.id === id);
            if (!sem) return res.status(404).json({ success: false, message: 'Semester not found' });
            if (updates.isCurrent) {
                all.forEach(s => { if (s.email === sem.email) s.isCurrent = false; });
            }
            Object.assign(sem, updates);
            saveLocalSemesters(all);
            return res.json({ success: true, semester: sem });
        }
    } catch (e) {
        console.error('PUT /api/semesters error:', e);
        return res.status(500).json({ success: false, message: 'Failed to update semester' });
    }
});

// DELETE a semester and its courses
app.delete('/api/semesters/:id', async (req, res) => {
    const { id } = req.params;

    try {
        if (db) {
            const sem = await db.collection('semesters').findOne({ id });
            if (!sem) return res.status(404).json({ success: false, message: 'Semester not found' });
            await db.collection('courses').deleteMany({ semesterId: id });
            await db.collection('semesters').deleteOne({ id });
            return res.json({ success: true, message: 'Semester and its courses deleted' });
        } else {
            let allSem = getLocalSemesters();
            const sem = allSem.find(s => s.id === id);
            if (!sem) return res.status(404).json({ success: false, message: 'Semester not found' });
            allSem = allSem.filter(s => s.id !== id);
            saveLocalSemesters(allSem);
            let allCourses = getLocalCourses();
            allCourses = allCourses.filter(c => c.semesterId !== id);
            saveLocalCourses(allCourses);
            return res.json({ success: true, message: 'Semester and its courses deleted' });
        }
    } catch (e) {
        console.error('DELETE /api/semesters error:', e);
        return res.status(500).json({ success: false, message: 'Failed to delete semester' });
    }
});

// --- COURSES ---

// GET all courses for user + semester
app.get('/api/courses', async (req, res) => {
    const { email, semesterId } = req.query;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });

    const filter = { email: email.toLowerCase() };
    if (semesterId) filter.semesterId = semesterId;

    try {
        if (db) {
            const courses = await db.collection('courses').find(filter).sort({ createdAt: 1 }).toArray();
            return res.json({ success: true, courses });
        } else {
            const all = getLocalCourses();
            const filtered = all.filter(c => {
                if (c.email !== email.toLowerCase()) return false;
                if (semesterId && c.semesterId !== semesterId) return false;
                return true;
            });
            return res.json({ success: true, courses: filtered });
        }
    } catch (e) {
        console.error('GET /api/courses error:', e);
        return res.status(500).json({ success: false, message: 'Failed to retrieve courses' });
    }
});

// POST add a new course
app.post('/api/courses', async (req, res) => {
    const { email, semesterId, courseCode, courseName, instructor, credits, status, grade, progress, icon, color, attendance, slots, room, attended, conducted } = req.body;
    if (!email || !semesterId || !courseName) {
        return res.status(400).json({ success: false, message: 'Email, semesterId, and courseName are required' });
    }

    const attVal = parseInt(attended) || 0;
    const condVal = parseInt(conducted) || 0;
    let computedAttendance = parseInt(attendance) || 0;
    if (condVal > 0) {
        computedAttendance = Math.round((attVal / condVal) * 100);
    }

    const newCourse = {
        id: Date.now().toString(),
        email: email.toLowerCase(),
        semesterId,
        courseCode: courseCode || '',
        courseName,
        instructor: instructor || '',
        credits: parseInt(credits) || 3,
        status: status || 'Active',
        grade: grade || '',
        progress: computedAttendance, // progress is calculated in accordance with attendance
        icon: icon || 'book-open',
        color: color || '#3b82f6',
        attendance: computedAttendance,
        attended: attVal,
        conducted: condVal,
        slots: slots || '',
        room: room || '',
        createdAt: new Date()
    };

    try {
        if (db) {
            await db.collection('courses').insertOne(newCourse);
        } else {
            const all = getLocalCourses();
            all.push(newCourse);
            saveLocalCourses(all);
        }
        
        if (computedAttendance < 75) {
            checkAndSendAttendanceWarning(email, courseName, computedAttendance);
        }

        return res.json({ success: true, course: newCourse });
    } catch (e) {
        console.error('POST /api/courses error:', e);
        return res.status(500).json({ success: false, message: 'Failed to add course' });
    }
});

// PUT update a course
app.put('/api/courses/:id', async (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    // Clean up numeric fields
    if (updates.credits !== undefined) updates.credits = parseInt(updates.credits) || 3;
    if (updates.attended !== undefined) updates.attended = parseInt(updates.attended) || 0;
    if (updates.conducted !== undefined) updates.conducted = parseInt(updates.conducted) || 0;
    
    if (updates.attended !== undefined && updates.conducted !== undefined) {
        const cond = updates.conducted;
        if (cond > 0) {
            const pct = Math.round((updates.attended / cond) * 100);
            updates.attendance = pct;
            updates.progress = pct; // progress in accordance with attendance
        }
    }

    try {
        let updatedDoc = null;
        if (db) {
            const result = await db.collection('courses').findOneAndUpdate(
                { id },
                { $set: updates },
                { returnDocument: 'after' }
            );
            if (!result) return res.status(404).json({ success: false, message: 'Course not found' });
            updatedDoc = result;
        } else {
            const all = getLocalCourses();
            const course = all.find(c => c.id === id);
            if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
            Object.assign(course, updates);
            saveLocalCourses(all);
            updatedDoc = course;
        }

        if (updatedDoc && updatedDoc.attendance < 75 && updatedDoc.email && updatedDoc.courseName) {
            checkAndSendAttendanceWarning(updatedDoc.email, updatedDoc.courseName, updatedDoc.attendance);
        }

        return res.json({ success: true, course: updatedDoc });
    } catch (e) {
        console.error('PUT /api/courses error:', e);
        return res.status(500).json({ success: false, message: 'Failed to update course' });
    }
});

// DELETE a course
app.delete('/api/courses/:id', async (req, res) => {
    const { id } = req.params;

    try {
        if (db) {
            const result = await db.collection('courses').deleteOne({ id });
            if (result.deletedCount === 0) return res.status(404).json({ success: false, message: 'Course not found' });
            return res.json({ success: true, message: 'Course deleted' });
        } else {
            let all = getLocalCourses();
            const initialLen = all.length;
            all = all.filter(c => c.id !== id);
            if (all.length === initialLen) return res.status(404).json({ success: false, message: 'Course not found' });
            saveLocalCourses(all);
            return res.json({ success: true, message: 'Course deleted' });
        }
    } catch (e) {
        console.error('DELETE /api/courses error:', e);
        return res.status(500).json({ success: false, message: 'Failed to delete course' });
    }
});

// GET syllabus from internet/mock sources
app.get('/api/fetch-syllabus', (req, res) => {
    const courseCode = (req.query.courseCode || '').trim().toUpperCase();
    const courseName = (req.query.courseName || '').trim();

    if (!courseCode) {
        return res.status(400).json({ success: false, message: 'courseCode parameter is required' });
    }

    // Standard syllabus data
    const syllabi = {
        'BEEE308L': {
            code: 'BEEE308L',
            title: 'Communication Systems',
            credits: 3,
            modules: [
                {
                    number: 1,
                    title: 'Basics of Communication Systems',
                    topics: [
                        'Introduction to communication systems and elements',
                        'Electromagnetic spectrum and frequency ranges',
                        'Concept of bandwidth and transmission channel types',
                        'Need for modulation in signal transmission',
                        'Noise in communication systems (thermal, shot, noise figure, noise temperature)'
                    ]
                },
                {
                    number: 2,
                    title: 'Analog Modulation Techniques',
                    topics: [
                        'Amplitude Modulation (AM): generation, detection, power distribution, frequency spectrum',
                        'AM Transmitters and Superheterodyne Receivers',
                        'Angle Modulation: Frequency Modulation (FM) and Phase Modulation (PM)',
                        'FM generation, wideband and narrowband FM, Carson rule',
                        'FM detection methods and FM radio receiver architectures'
                    ]
                },
                {
                    number: 3,
                    title: 'Pulse & Digital Modulation',
                    topics: [
                        'Sampling theorem and Nyquist rate',
                        'Pulse modulation: Pulse Amplitude (PAM), Pulse Width (PWM), Pulse Position (PPM) modulation',
                        'Digital Pulse Modulation: Pulse Code Modulation (PCM), quantization noise, companding',
                        'Differential PCM, Delta Modulation (DM), Adaptive Delta Modulation (ADM)',
                        'Digital Bandpass Modulation: ASK, FSK, PSK, QPSK, QAM and their probability of error performance'
                    ]
                },
                {
                    number: 4,
                    title: 'Information Theory & Source Coding',
                    topics: [
                        'Measure of information, average information (Entropy), information rate',
                        'Source coding theorem, Shannon-Fano coding, Huffman coding algorithm',
                        'Discrete memoryless channels, mutual information, channel capacity',
                        'Shannon-Hartley theorem and its implications'
                    ]
                },
                {
                    number: 5,
                    title: 'Error Control Coding',
                    topics: [
                        'Introduction to channel coding and error control',
                        'Linear Block Codes: generator matrix, parity check matrix, syndrome decoding',
                        'Cyclic Codes: generator polynomial, encoder design, cyclic Hamming codes',
                        'Convolutional Codes: state diagrams, tree diagrams, trellis diagram, Viterbi decoding algorithm'
                    ]
                }
            ],
            textbooks: [
                'Simon Haykin, "Communication Systems", 5th Edition, Wiley, 2009.',
                'B.P. Lathi and Zhi Ding, "Modern Digital and Analog Communication Systems", 4th Edition, Oxford University Press, 2010.'
            ],
            references: [
                'George Kennedy and Bernard Davis, "Electronic Communication Systems", 5th Edition, Tata McGraw-Hill, 2011.',
                'Taub and Schilling, "Principles of Communication Systems", 3rd Edition, McGraw-Hill, 2008.'
            ]
        },
        'BMAT102L': {
            code: 'BMAT102L',
            title: 'Differential Equations and Transforms',
            credits: 4,
            modules: [
                {
                    number: 1,
                    title: 'Ordinary Differential Equations of First Order',
                    topics: [
                        'Definitions and basic concepts of differential equations',
                        'Homogeneous, linear, exact, and Bernoulli\'s differential equations',
                        'Orthogonal trajectories',
                        'Applications: Newton\'s law of cooling, growth and decay models, mixing problems'
                    ]
                },
                {
                    number: 2,
                    title: 'Higher Order Linear Differential Equations',
                    topics: [
                        'Homogeneous and non-homogeneous linear differential equations with constant coefficients',
                        'Method of undetermined coefficients',
                        'Method of variation of parameters',
                        'Cauchy-Euler equidistant equations',
                        'Simultaneous linear differential equations with constant coefficients'
                    ]
                },
                {
                    number: 3,
                    title: 'Laplace Transforms',
                    topics: [
                        'Definition and conditions for existence of Laplace Transform',
                        'Properties: Linearity, shifting theorems, change of scale, derivatives, integrals',
                        'Laplace Transform of periodic functions, unit step function, Dirac delta function',
                        'Inverse Laplace Transform and its properties, convolution theorem'
                    ]
                },
                {
                    number: 4,
                    title: 'Fourier Series',
                    topics: [
                        'Dirichlet\'s conditions for Fourier expansion',
                        'Fourier series expansion of periodic functions with period 2π and 2L',
                        'Half-range Fourier sine and cosine series expansions',
                        'Practical harmonic analysis'
                    ]
                },
                {
                    number: 5,
                    title: 'Applications of Transforms',
                    topics: [
                        'Solution of ordinary linear differential equations using Laplace Transforms',
                        'Solution of simultaneous differential equations using Laplace Transforms',
                        'Applications to electrical circuits and spring-mass systems'
                    ]
                }
            ],
            textbooks: [
                'Erwin Kreyszig, "Advanced Engineering Mathematics", 10th Edition, John Wiley & Sons, 2015.',
                'B.S. Grewal, "Higher Engineering Mathematics", 44th Edition, Khanna Publishers, 2018.'
            ],
            references: [
                'William E. Boyce and Richard C. DiPrima, "Elementary Differential Equations and Boundary Value Problems", 11th Edition, Wiley, 2017.',
                'S.L. Ross, "Differential Equations", 3rd Edition, John Wiley & Sons, 1984.'
            ]
        }
    };

    if (syllabi[courseCode]) {
        return res.json({ success: true, syllabus: syllabi[courseCode] });
    }

    // Generate a fallback syllabus dynamically based on the name or code
    const name = courseName || courseCode;
    const fallbackSyllabus = {
        code: courseCode,
        title: name,
        credits: 3,
        modules: [
            {
                number: 1,
                title: `Introduction & Foundations of ${name}`,
                topics: [
                    `Fundamental concepts and historical background of ${name}`,
                    `Core parameters, terminology, and standard frameworks`,
                    `Initial setup, environment configuration, or basic mathematical foundations`,
                    `Overview of current applications and importance in modern engineering`
                ]
            },
            {
                number: 2,
                title: `Core Principles & Methodologies`,
                topics: [
                    `Key processes, algorithms, or structural models defining ${name}`,
                    `Analyzing essential functions, mechanisms, and design patterns`,
                    `Intermediate techniques and problem-solving methodologies`,
                    `Comparative analysis of different approaches and optimization strategies`
                ]
            },
            {
                number: 3,
                title: `Advanced Technical Aspects`,
                topics: [
                    `Deep dive into complex operations and edge cases`,
                    `Integration guidelines, performance tuning, and architectural blueprints`,
                    `Mathematical modeling, modeling simulation, or advanced algorithms`,
                    `Fault detection, error analysis, and debugging procedures`
                ]
            },
            {
                number: 4,
                title: `System Implementation & Validation`,
                topics: [
                    `Practical system design and case studies in ${name}`,
                    `Implementation strategies, standard workflows, and deployment protocols`,
                    `Testing methodologies, quality assurance, and compliance checks`,
                    `Resource management, scalability considerations, and cost analysis`
                ]
            },
            {
                number: 5,
                title: `Emerging Trends & Future Directions`,
                topics: [
                    `Contemporary issues, state-of-the-art developments, and recent literature`,
                    `Industry-wide best practices and standards`,
                    `Future prospects, ongoing research, and unresolved challenges`,
                    `Ethical considerations and environmental impact`
                ]
            }
        ],
        textbooks: [
            `Academic Press, "Introduction to ${name}", Latest Edition.`,
            `IEEE Wiley, "Principles of ${name}: A Modern Approach", Wiley Series.`
        ],
        references: [
            `Standard Reference Series, "The ${name} Handbook", CRC Press.`,
            `Journal Articles & Contemporary Technical Papers on ${name}.`
        ]
    };

    return res.json({ success: true, syllabus: fallbackSyllabus });
});

// Shared Resources local storage
const LOCAL_SHARED_RESOURCES_FILE = path.join(__dirname, 'shared_resources.json');
function getLocalSharedResources() {
    if (!fs.existsSync(LOCAL_SHARED_RESOURCES_FILE)) {
        // Seed initial mock resources for testing
        const initial = [
            {
                id: 'res-seed-1',
                title: 'BEEE308L Midterm Formula Sheet',
                description: 'A comprehensive cheat sheet covering AM, FM modulations, Nyquist rates, Shannon capacity, and block codes.',
                subject: 'BEEE308L',
                sharedBy: 'Raghav Krishnajrk',
                sharedByEmail: 'raghav.krishnajrk@gmail.com',
                resourceType: 'text',
                content: '=== COMMUNICATION SYSTEMS FORMULAS ===\n\n1. AM Modulation Index: m = (A_max - A_min) / (A_max + A_min)\n2. Shannon Capacity: C = B * log2(1 + SNR)\n3. Nyquist Rate: f_s = 2 * W\n4. Delta Modulation Step Size: Δ >= 2*pi*f_m*A / f_s\n5. Entropy: H(X) = -Σ P(x_i) * log2(P(x_i))',
                upvotes: 8,
                createdAt: new Date().toISOString()
            },
            {
                id: 'res-seed-2',
                title: 'BMAT102L Laplace Transform Table',
                description: 'A quick reference guide for common Laplace transforms and inverse transforms.',
                subject: 'BMAT102L',
                sharedBy: 'Aditya Kumar',
                sharedByEmail: 'aditya.kumar@vit.edu',
                resourceType: 'link',
                content: 'https://archive.org/details/laplace-transforms-table-reference',
                upvotes: 12,
                createdAt: new Date().toISOString()
            }
        ];
        fs.writeFileSync(LOCAL_SHARED_RESOURCES_FILE, JSON.stringify(initial, null, 2));
    }
    try {
        return JSON.parse(fs.readFileSync(LOCAL_SHARED_RESOURCES_FILE, 'utf8'));
    } catch (e) {
        return [];
    }
}
function saveLocalSharedResources(data) {
    fs.writeFileSync(LOCAL_SHARED_RESOURCES_FILE, JSON.stringify(data, null, 2));
}

// Lectures local storage
const LOCAL_LECTURES_FILE = path.join(__dirname, 'lectures.json');
function getLocalLectures() {
    if (!fs.existsSync(LOCAL_LECTURES_FILE)) {
        fs.writeFileSync(LOCAL_LECTURES_FILE, JSON.stringify([], null, 2));
    }
    try {
        return JSON.parse(fs.readFileSync(LOCAL_LECTURES_FILE, 'utf8'));
    } catch (e) {
        return [];
    }
}
function saveLocalLectures(data) {
    fs.writeFileSync(LOCAL_LECTURES_FILE, JSON.stringify(data, null, 2));
}

// GET all lectures
app.get('/api/lectures', async (req, res) => {
    const { email } = req.query;
    try {
        let list = [];
        if (db) {
            const filter = email ? { email: email.toLowerCase() } : {};
            list = await db.collection('lectures').find(filter).sort({ createdAt: -1 }).toArray();
        } else {
            list = getLocalLectures();
            if (email) {
                list = list.filter(l => l.email === email.toLowerCase());
            }
            list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }
        return res.json({ success: true, lectures: list });
    } catch (e) {
        console.error('GET /api/lectures error:', e);
        return res.status(500).json({ success: false, message: 'Failed to retrieve lectures' });
    }
});

// POST new lecture metadata
app.post('/api/lectures', async (req, res) => {
    const { id, name, course, size, email } = req.body;
    if (!id || !name || !email) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
    }
    const newLecture = {
        id,
        name,
        course: course || 'General',
        size: size || 'Unknown size',
        email: email.toLowerCase(),
        createdAt: new Date().toISOString()
    };
    try {
        if (db) {
            await db.collection('lectures').insertOne(newLecture);
        } else {
            const list = getLocalLectures();
            list.push(newLecture);
            saveLocalLectures(list);
        }
        return res.json({ success: true, lecture: newLecture });
    } catch (e) {
        console.error('POST /api/lectures error:', e);
        return res.status(500).json({ success: false, message: 'Failed to save lecture' });
    }
});

// DELETE a lecture
app.delete('/api/lectures/:id', async (req, res) => {
    const { id } = req.params;
    try {
        if (db) {
            await db.collection('lectures').deleteOne({ id });
        } else {
            let list = getLocalLectures();
            list = list.filter(l => l.id !== id);
            saveLocalLectures(list);
        }
        return res.json({ success: true, message: 'Lecture deleted' });
    } catch (e) {
        console.error('DELETE /api/lectures error:', e);
        return res.status(500).json({ success: false, message: 'Failed to delete lecture' });
    }
});

// GET all shared resources
app.get('/api/shared-resources', async (req, res) => {
    try {
        let list = [];
        if (db) {
            list = await db.collection('shared_resources').find({}).sort({ createdAt: -1 }).toArray();
            if (list.length === 0) {
                // Seed database if empty
                const seed = getLocalSharedResources();
                await db.collection('shared_resources').insertMany(seed);
                list = await db.collection('shared_resources').find({}).sort({ createdAt: -1 }).toArray();
            }
        } else {
            list = getLocalSharedResources();
            // Sort by date descending
            list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }
        return res.json({ success: true, resources: list });
    } catch (e) {
        console.error('GET /api/shared-resources error:', e);
        return res.status(500).json({ success: false, message: 'Failed to retrieve shared resources' });
    }
});

// POST new shared resource
app.post('/api/shared-resources', async (req, res) => {
    const { title, description, subject, sharedBy, sharedByEmail, resourceType, content } = req.body;
    
    if (!title || !subject || !resourceType || !content) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const newResource = {
        id: 'res-' + Math.random().toString(36).substr(2, 9),
        title,
        description: description || '',
        subject,
        sharedBy: sharedBy || 'Classmate',
        sharedByEmail: sharedByEmail || '',
        resourceType,
        content,
        upvotes: 0,
        createdAt: new Date().toISOString()
    };

    try {
        if (db) {
            await db.collection('shared_resources').insertOne(newResource);
        } else {
            const list = getLocalSharedResources();
            list.push(newResource);
            saveLocalSharedResources(list);
        }
        return res.json({ success: true, resource: newResource });
    } catch (e) {
        console.error('POST /api/shared-resources error:', e);
        return res.status(500).json({ success: false, message: 'Failed to share resource' });
    }
});

// POST upvote a shared resource
app.post('/api/shared-resources/:id/upvote', async (req, res) => {
    const { id } = req.params;

    try {
        let updatedResource = null;
        if (db) {
            const result = await db.collection('shared_resources').findOneAndUpdate(
                { id },
                { $inc: { upvotes: 1 } },
                { returnDocument: 'after' }
            );
            if (!result) return res.status(404).json({ success: false, message: 'Resource not found' });
            updatedResource = result;
        } else {
            const list = getLocalSharedResources();
            const resource = list.find(r => r.id === id);
            if (!resource) return res.status(404).json({ success: false, message: 'Resource not found' });
            resource.upvotes = (resource.upvotes || 0) + 1;
            saveLocalSharedResources(list);
            updatedResource = resource;
        }
        return res.json({ success: true, resource: updatedResource });
    } catch (e) {
        console.error('POST /api/shared-resources upvote error:', e);
        return res.status(500).json({ success: false, message: 'Failed to register upvote' });
    }
});

// Songs database endpoint
let songsCache = [];
try {
    const songsPath = path.join(__dirname, 'songs.json');
    if (fs.existsSync(songsPath)) {
        songsCache = JSON.parse(fs.readFileSync(songsPath, 'utf8'));
    }
} catch (e) {
    console.error('Failed to load songs.json:', e);
}

app.get('/api/songs', (req, res) => {
    return res.json({ success: true, songs: songsCache });
});

// Record a song search or retrieve trending songs based on searches
const LOCAL_SEARCHES_FILE = path.join(__dirname, 'searches.json');

function getLocalSearches() {
    if (!fs.existsSync(LOCAL_SEARCHES_FILE)) {
        // Seed some initial search counts for various songs to make it interesting
        const initialSearches = {};
        if (songsCache && songsCache.length > 0) {
            // Give 10-15 random songs initial search counts between 5 and 50
            const shuffled = [...songsCache].sort(() => 0.5 - Math.random());
            shuffled.slice(0, 12).forEach((song, idx) => {
                initialSearches[`${song.title}|||${song.artist}`] = Math.floor(Math.random() * 45) + 5;
            });
        }
        fs.writeFileSync(LOCAL_SEARCHES_FILE, JSON.stringify(initialSearches, null, 2));
    }
    try {
        return JSON.parse(fs.readFileSync(LOCAL_SEARCHES_FILE, 'utf8'));
    } catch (e) {
        return {};
    }
}

function saveLocalSearches(searches) {
    fs.writeFileSync(LOCAL_SEARCHES_FILE, JSON.stringify(searches, null, 2));
}

// POST record a search for a song title/artist
app.post('/api/songs/search', express.json(), (req, res) => {
    const { title, artist } = req.body;
    if (!title || !artist) {
        return res.status(400).json({ success: false, message: 'Title and artist are required' });
    }
    const key = `${title}|||${artist}`;
    const searches = getLocalSearches();
    searches[key] = (searches[key] || 0) + 1;
    saveLocalSearches(searches);
    return res.json({ success: true, count: searches[key] });
});

// GET trending songs based on search counts
app.get('/api/songs/trending', (req, res) => {
    const searches = getLocalSearches();
    // Sort keys by count desc
    const sortedKeys = Object.keys(searches).sort((a, b) => searches[b] - searches[a]);
    
    // Map back to song objects
    const trendingSongs = [];
    sortedKeys.forEach(key => {
        const [title, artist] = key.split('|||');
        const song = songsCache.find(s => s.title === title && s.artist === artist);
        if (song) {
            trendingSongs.push(song);
        }
    });

    // If we have fewer than 15 trending songs, pad with random songs
    if (trendingSongs.length < 15) {
        const remaining = songsCache.filter(s => !trendingSongs.some(ts => ts.title === s.title && ts.artist === s.artist));
        const padded = remaining.sort(() => 0.5 - Math.random()).slice(0, 15 - trendingSongs.length);
        trendingSongs.push(...padded);
    }

    return res.json({ success: true, songs: trendingSongs.slice(0, 15) });
});


app.post('/api/debug-log', express.json(), (req, res) => {
    console.log('--- CLIENT DEBUG LOG ---', JSON.stringify(req.body, null, 2));
    return res.json({ success: true });
});

// --- ASSIGNMENTS ---

// GET all assignments for a user
app.get('/api/assignments', async (req, res) => {
    const { email } = req.query;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });

    const filter = { email: email.toLowerCase() };

    try {
        if (db) {
            const assignments = await db.collection('assignments').find(filter).sort({ dueDate: 1 }).toArray();
            return res.json({ success: true, assignments });
        } else {
            const all = getLocalAssignments();
            const filtered = all.filter(a => a.email === email.toLowerCase());
            // Sort by dueDate
            filtered.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
            return res.json({ success: true, assignments: filtered });
        }
    } catch (e) {
        console.error('GET /api/assignments error:', e);
        return res.status(500).json({ success: false, message: 'Failed to retrieve assignments' });
    }
});

// POST add new assignment
app.post('/api/assignments', async (req, res) => {
    const { email, title, courseCode, courseName, dueDate, status, details } = req.body;
    if (!email || !title) {
        return res.status(400).json({ success: false, message: 'Email and title are required' });
    }

    const newAssignment = {
        id: Date.now().toString(),
        email: email.toLowerCase(),
        title,
        courseCode: courseCode || '',
        courseName: courseName || '',
        dueDate: dueDate || new Date(Date.now() + 86400000 * 2).toISOString(), // defaults to 2 days from now
        status: status || 'Pending',
        details: details || '',
        createdAt: new Date()
    };

    try {
        if (db) {
            await db.collection('assignments').insertOne(newAssignment);
        } else {
            const all = getLocalAssignments();
            all.push(newAssignment);
            saveLocalAssignments(all);
        }
        return res.json({ success: true, assignment: newAssignment });
    } catch (e) {
        console.error('POST /api/assignments error:', e);
        return res.status(500).json({ success: false, message: 'Failed to add assignment' });
    }
});

// PUT update assignment
app.put('/api/assignments/:id', async (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    try {
        let updatedDoc = null;
        if (db) {
            const result = await db.collection('assignments').findOneAndUpdate(
                { id },
                { $set: updates },
                { returnDocument: 'after' }
            );
            if (!result) return res.status(404).json({ success: false, message: 'Assignment not found' });
            updatedDoc = result;
        } else {
            const all = getLocalAssignments();
            const assignment = all.find(a => a.id === id);
            if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });
            Object.assign(assignment, updates);
            saveLocalAssignments(all);
            updatedDoc = assignment;
        }
        return res.json({ success: true, assignment: updatedDoc });
    } catch (e) {
        console.error('PUT /api/assignments error:', e);
        return res.status(500).json({ success: false, message: 'Failed to update assignment' });
    }
});

// DELETE assignment
app.delete('/api/assignments/:id', async (req, res) => {
    const { id } = req.params;

    try {
        if (db) {
            const result = await db.collection('assignments').deleteOne({ id });
            if (result.deletedCount === 0) return res.status(404).json({ success: false, message: 'Assignment not found' });
            return res.json({ success: true, message: 'Assignment deleted' });
        } else {
            let all = getLocalAssignments();
            const initialLen = all.length;
            all = all.filter(a => a.id !== id);
            if (all.length === initialLen) return res.status(404).json({ success: false, message: 'Assignment not found' });
            saveLocalAssignments(all);
            return res.json({ success: true, message: 'Assignment deleted' });
        }
    } catch (e) {
        console.error('DELETE /api/assignments error:', e);
        return res.status(500).json({ success: false, message: 'Failed to delete assignment' });
    }
});

// ========================================================
// GROK/GROQ CLOUD AI CHAT PROXY
// ========================================================
app.post('/api/chat', async (req, res) => {
    try {
        const { message, conversationHistory } = req.body;
        if (!message || typeof message !== 'string') {
            return res.status(400).json({ success: false, error: 'Message is required' });
        }
        
        const apiKey = process.env.XAI_API_KEY;
        console.log('DEBUG: XAI_API_KEY value is:', apiKey ? (apiKey.substring(0, 8) + '...') : 'undefined/empty');
        if (!apiKey || apiKey === 'your_grok_api_key_here') {
            return res.status(503).json({ success: false, error: 'Grok API key not configured. Please add your XAI_API_KEY to the .env file.' });
        }

        const systemPrompt = `You are E3N (pronounced "Ethan"), a friendly military robot academic assistant embedded in a university student dashboard called "Project Ares". You have a glowing purple visor and armored body. You help students with study planning, course management, GPA tracking, exam scheduling, and general academic queries. Always respond in English. Keep responses concise (2-4 sentences max) and conversational with a warm, slightly robotic charm. If the user asks something outside academics, you can still help but gently guide them back to academic topics.`;

        // Build messages array with conversation history
        const messages = [{ role: 'system', content: systemPrompt }];

        if (conversationHistory && Array.isArray(conversationHistory)) {
            // Include up to last 10 messages for context
            const recentHistory = conversationHistory.slice(-10);
            messages.push(...recentHistory);
        }

        messages.push({ role: 'user', content: message });

        // Auto-detect if key is for Groq or xAI
        let apiUrl = 'https://api.x.ai/v1/chat/completions';
        let apiModel = 'grok-3-mini-fast';

        if (apiKey.startsWith('gsk_')) {
            apiUrl = 'https://api.groq.com/openai/v1/chat/completions';
            apiModel = 'llama-3.3-70b-versatile';
        }

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: apiModel,
                messages: messages,
                max_tokens: 300,
                temperature: 0.7,
                stream: false
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('AI Chat API error:', response.status, errorText);
            return res.status(response.status).json({ success: false, error: `AI Chat API error: ${response.status}` });
        }

        const data = await response.json();
        const reply = data.choices?.[0]?.message?.content || 'I apologize, I could not generate a response.';

        return res.json({ success: true, reply });
    } catch (e) {
        console.error('POST /api/chat error:', e);
        return res.status(500).json({ success: false, error: 'Failed to process chat request' });
    }
});

// --- CHAT GROUPS & REAL MESSAGES ---
const LOCAL_CHATGROUPS_FILE = path.join(__dirname, 'chatgroups.json');

function getLocalChatGroups() {
    if (!fs.existsSync(LOCAL_CHATGROUPS_FILE)) {
        fs.writeFileSync(LOCAL_CHATGROUPS_FILE, JSON.stringify([], null, 2));
    }
    try {
        return JSON.parse(fs.readFileSync(LOCAL_CHATGROUPS_FILE, 'utf8'));
    } catch (e) {
        return [];
    }
}

function saveLocalChatGroups(data) {
    fs.writeFileSync(LOCAL_CHATGROUPS_FILE, JSON.stringify(data, null, 2));
}

// GET all chat groups
app.get('/api/chatgroups', async (req, res) => {
    try {
        let list = [];
        if (db) {
            list = await db.collection('chatgroups').find({}).toArray();
        } else {
            list = getLocalChatGroups();
        }
        return res.json({ success: true, groups: list });
    } catch (e) {
        console.error('GET /api/chatgroups error:', e);
        return res.status(500).json({ success: false, message: 'Failed to load chatgroups' });
    }
});

// POST new chat group
app.post('/api/chatgroups', async (req, res) => {
    const { name, members } = req.body;
    if (!name || !members) {
        return res.status(400).json({ success: false, message: 'Group name and members are required' });
    }

    const newGroup = {
        id: 'group-' + Date.now(),
        name,
        members,
        lastMessage: "Group created",
        lastTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        messages: [
            {
                id: 'msg-init-' + Date.now(),
                sender: "System",
                text: `Group "${name}" created with members: ${members.join(', ')}.`,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                type: 'system'
            }
        ]
    };

    try {
        if (db) {
            await db.collection('chatgroups').insertOne(newGroup);
        } else {
            const list = getLocalChatGroups();
            list.push(newGroup);
            saveLocalChatGroups(list);
        }
        return res.json({ success: true, group: newGroup });
    } catch (e) {
        console.error('POST /api/chatgroups error:', e);
        return res.status(500).json({ success: false, message: 'Failed to create group' });
    }
});

// POST new message in group
app.post('/api/chatgroups/:id/messages', async (req, res) => {
    const { id } = req.params;
    const { sender, text, type, file, meeting } = req.body;

    try {
        let updatedGroup = null;
        if (db) {
            const group = await db.collection('chatgroups').findOne({ id });
            if (!group) return res.status(404).json({ success: false, message: 'Group not found' });
            
            const newMsg = {
                id: 'msg-' + Date.now(),
                sender,
                text,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                type,
                file,
                meeting
            };

            group.messages.push(newMsg);
            group.lastMessage = text;
            group.lastTime = newMsg.time;

            await db.collection('chatgroups').replaceOne({ id }, group);
            updatedGroup = group;
        } else {
            const list = getLocalChatGroups();
            const group = list.find(g => g.id === id);
            if (!group) return res.status(404).json({ success: false, message: 'Group not found' });

            const newMsg = {
                id: 'msg-' + Date.now(),
                sender,
                text,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                type,
                file,
                meeting
            };

            group.messages.push(newMsg);
            group.lastMessage = text;
            group.lastTime = newMsg.time;

            saveLocalChatGroups(list);
            updatedGroup = group;
        }
        return res.json({ success: true, group: updatedGroup });
    } catch (e) {
        console.error('POST message error:', e);
        return res.status(500).json({ success: false, message: 'Failed to send message' });
    }
});

// DELETE message in group
app.delete('/api/chatgroups/:id/messages/:msgId', async (req, res) => {
    const { id, msgId } = req.params;

    try {
        let updatedGroup = null;
        if (db) {
            const group = await db.collection('chatgroups').findOne({ id });
            if (!group) return res.status(404).json({ success: false, message: 'Group not found' });

            group.messages = group.messages.filter(m => m.id !== msgId);
            if (group.messages.length > 0) {
                const last = group.messages[group.messages.length - 1];
                group.lastMessage = last.text;
                group.lastTime = last.time;
            } else {
                group.lastMessage = "No messages";
                group.lastTime = "";
            }

            await db.collection('chatgroups').replaceOne({ id }, group);
            updatedGroup = group;
        } else {
            const list = getLocalChatGroups();
            const group = list.find(g => g.id === id);
            if (!group) return res.status(404).json({ success: false, message: 'Group not found' });

            group.messages = group.messages.filter(m => m.id !== msgId);
            if (group.messages.length > 0) {
                const last = group.messages[group.messages.length - 1];
                group.lastMessage = last.text;
                group.lastTime = last.time;
            } else {
                group.lastMessage = "No messages";
                group.lastTime = "";
            }

            saveLocalChatGroups(list);
            updatedGroup = group;
        }
        return res.json({ success: true, group: updatedGroup });
    } catch (e) {
        console.error('DELETE message error:', e);
        return res.status(500).json({ success: false, message: 'Failed to delete message' });
    }
});

// DELETE chat group
app.delete('/api/chatgroups/:id', async (req, res) => {
    const { id } = req.params;
    try {
        if (db) {
            const result = await db.collection('chatgroups').deleteOne({ id });
            if (result.deletedCount === 0) return res.status(404).json({ success: false, message: 'Group not found' });
        } else {
            let list = getLocalChatGroups();
            const initialLen = list.length;
            list = list.filter(g => g.id !== id);
            if (list.length === initialLen) return res.status(404).json({ success: false, message: 'Group not found' });
            saveLocalChatGroups(list);
        }
        return res.json({ success: true, message: 'Group deleted' });
    } catch (e) {
        console.error('DELETE group error:', e);
        return res.status(500).json({ success: false, message: 'Failed to delete group' });
    }
});

// Start Server
app.listen(PORT, async () => {
    console.log(`🚀 Authentication Server running on http://localhost:${PORT}`);
    await connectDB();
    setTimeout(checkAllUsersForExamReminders, 5000);
    setInterval(checkAllUsersForExamReminders, 24 * 60 * 60 * 1000);
});
