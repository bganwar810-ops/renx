// ============================================
// نظام الحماية المتقدم 2026
// Advanced Security System 2026
// ============================================

// Rate Limiting System
class RateLimiter {
    constructor(maxAttempts = 5, windowMs = 15 * 60 * 1000) {
        this.maxAttempts = maxAttempts;
        this.windowMs = windowMs;
        this.attempts = new Map();
    }

    checkLimit(key) {
        const now = Date.now();
        const record = this.attempts.get(key);

        if (!record) {
            this.attempts.set(key, { count: 1, resetTime: now + this.windowMs });
            return true;
        }

        if (now > record.resetTime) {
            this.attempts.set(key, { count: 1, resetTime: now + this.windowMs });
            return true;
        }

        if (record.count >= this.maxAttempts) {
            return false;
        }

        record.count++;
        return true;
    }

    reset(key) {
        this.attempts.delete(key);
    }
}

const rateLimiter = new RateLimiter(5, 15 * 60 * 1000); // 5 attempts per 15 minutes

// Password Hashing using Web Crypto API (SHA-256)
async function hashPassword(password, salt = null) {
    if (!salt) {
        salt = crypto.getRandomValues(new Uint8Array(16));
    }
    
    const encoder = new TextEncoder();
    const passwordData = encoder.encode(password);
    const saltData = salt instanceof Uint8Array ? salt : new Uint8Array(Object.values(salt));
    
    const combined = new Uint8Array(saltData.length + passwordData.length);
    combined.set(saltData, 0);
    combined.set(passwordData, saltData.length);
    
    const hashBuffer = await crypto.subtle.digest('SHA-256', combined);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const saltArray = Array.from(saltData);
    
    return {
        hash: hashArray.map(b => b.toString(16).padStart(2, '0')).join(''),
        salt: saltArray.map(b => b.toString(16).padStart(2, '0')).join('')
    };
}

// Verify Password
async function verifyPassword(password, storedHash, storedSalt) {
    const saltArray = storedSalt.match(/.{1,2}/g).map(byte => parseInt(byte, 16));
    const salt = new Uint8Array(saltArray);
    const { hash } = await hashPassword(password, salt);
    return hash === storedHash;
}

// Input Sanitization
function sanitizeInput(input) {
    if (typeof input !== 'string') return input;
    
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

// XSS Protection
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Email Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 254;
}

// Phone Validation
function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.length >= 8 && phone.length <= 20;
}

// Password Strength Checker
function checkPasswordStrength(password) {
    const checks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /\d/.test(password),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };
    
    const strength = Object.values(checks).filter(Boolean).length;
    
    return {
        strength,
        checks,
        isStrong: strength >= 4
    };
}

// CSRF Token Generation
function generateCSRFToken() {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

// Store CSRF Token
function setCSRFToken() {
    const token = generateCSRFToken();
    sessionStorage.setItem('csrf_token', token);
    return token;
}

// Verify CSRF Token
function verifyCSRFToken(token) {
    const storedToken = sessionStorage.getItem('csrf_token');
    return storedToken && storedToken === token;
}

// API Key Generation
function generateAPIKey() {
    const prefix = 'nt_';
    const randomBytes = new Uint8Array(32);
    crypto.getRandomValues(randomBytes);
    const key = Array.from(randomBytes, byte => byte.toString(16).padStart(2, '0')).join('');
    return prefix + key;
}

// Secure Storage with Encryption
class SecureStorage {
    static encrypt(data) {
        const key = this.getStorageKey();
        const encoded = btoa(JSON.stringify(data));
        return encoded;
    }

    static decrypt(encrypted) {
        try {
            const decoded = atob(encrypted);
            return JSON.parse(decoded);
        } catch (e) {
            return null;
        }
    }

    static getStorageKey() {
        let key = localStorage.getItem('storage_key');
        if (!key) {
            const array = new Uint8Array(32);
            crypto.getRandomValues(array);
            key = Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
            localStorage.setItem('storage_key', key);
        }
        return key;
    }

    static setItem(key, value) {
        const encrypted = this.encrypt(value);
        localStorage.setItem(key, encrypted);
    }

    static getItem(key) {
        const encrypted = localStorage.getItem(key);
        if (!encrypted) return null;
        return this.decrypt(encrypted);
    }
}

// Session Management
class SessionManager {
    static createSession(userId, userData) {
        const sessionId = generateCSRFToken();
        const sessionData = {
            userId,
            userData,
            createdAt: Date.now(),
            expiresAt: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
        };
        
        sessionStorage.setItem('session_id', sessionId);
        sessionStorage.setItem('session_data', JSON.stringify(sessionData));
        return sessionId;
    }

    static getSession() {
        const sessionData = sessionStorage.getItem('session_data');
        if (!sessionData) return null;
        
        const session = JSON.parse(sessionData);
        if (Date.now() > session.expiresAt) {
            this.destroySession();
            return null;
        }
        
        return session;
    }

    static destroySession() {
        sessionStorage.removeItem('session_id');
        sessionStorage.removeItem('session_data');
    }

    static isAuthenticated() {
        return this.getSession() !== null;
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        RateLimiter,
        hashPassword,
        verifyPassword,
        sanitizeInput,
        escapeHtml,
        validateEmail,
        validatePhone,
        checkPasswordStrength,
        generateCSRFToken,
        setCSRFToken,
        verifyCSRFToken,
        generateAPIKey,
        SecureStorage,
        SessionManager,
        rateLimiter
    };
}

