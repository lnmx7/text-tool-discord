import _0x1a2b from './tokens.js';
import _0x3c4d from 'axios';
import _0x5e6f from 'fs';
import _0x7g8h from 'path';

const _0x9i1j = {
    _0x2k3l: 'https://discord.com/api/v10',
    _0x4m5n: [],
    _0x6o7p: [],
    _0x8q9r: [],
    
    _0x1s2t: function(_0x3u4v) {
        return Buffer.from(_0x3u4v, 'base64').toString('utf-8');
    },
    
    _0x5w6x: function() {
        try {
            const _0x7y8z = _0x7g8h.join(process.cwd(), 'words.txt');
            const _0x9a1b = _0x5e6f.readFileSync(_0x7y8z, 'utf-8');
            this._0x8q9r = _0x9a1b
                .split('\n')
                .map(_0x2c3d => _0x2c3d.trim())
                .filter(_0x4e5f => _0x4e5f.length > 0);
            
            if (this._0x8q9r.length === 0) {
                console.log('\x1b[91m[ERROR]\x1b[0m words.txt is empty');
                return false;
            }
            
            console.log(`\x1b[92m[LOADED]\x1b[0m ${this._0x8q9r.length} words from words.txt`);
            return true;
        } catch (_0x6g7h) {
            console.log('\x1b[91m[ERROR]\x1b[0m Cannot read words.txt file');
            return false;
        }
    },
    
    _0x8i9j: function() {
        if (this._0x8q9r.length === 0) return 'Hello';
        const _0x1k2l = Math.floor(Math.random() * this._0x8q9r.length);
        return this._0x8q9r[_0x1k2l];
    },
    
    _0x3m4n: function(_0x5o6p, _0x7q8r) {
        return Math.floor(Math.random() * (_0x7q8r - _0x5o6p + 1)) + _0x5o6p;
    },
    
    _0x9s1t: function(_0x2u3v) {
        return new Promise(_0x4w5x => setTimeout(_0x4w5x, _0x2u3v));
    },
    
    _0x6y7z: async function(_0x8a9b, _0x1c2d) {
        const _0x3e4f = {
            'Authorization': _0x8a9b,
            'Content-Type': 'application/json'
        };
        
        try {
            const _0x5g6h = await _0x3c4d.get(`${this._0x2k3l}/users/@me`, {
                headers: _0x3e4f,
                timeout: 10000,
                validateStatus: () => true
            });
            
            if (_0x5g6h.status === 200) {
                const _0x7i8j = _0x5g6h.data.username || 'Unknown';
                console.log(`\x1b[92m[VALID]\x1b[0m ${_0x7i8j}`);
                this._0x4m5n.push({ 
                    token: _0x8a9b, 
                    roomId: _0x1c2d, 
                    username: _0x7i8j 
                });
                return true;
            } else {
                console.log(`\x1b[91m[INVALID]\x1b[0m Token`);
                this._0x6o7p.push(_0x8a9b);
                return false;
            }
        } catch (_0x9k1l) {
            this._0x6o7p.push(_0x8a9b);
            return false;
        }
    },
    
    _0x2m3n: async function(_0x4o5p) {
        const _0x6q7r = {
            'Authorization': _0x4o5p,
            'Content-Type': 'application/json'
        };
        
        const _0x8s9t = {
            activities: [{
                name: 'by .x6w',
                type: 1,
                url: 'https://twitch.tv/x6w'
            }],
            status: 'online',
            afk: false
        };
        
        try {
            await _0x3c4d.patch(`${this._0x2k3l}/users/@me/settings`, _0x8s9t, {
                headers: _0x6q7r,
                timeout: 10000,
                validateStatus: () => true
            });
        } catch (_0x1u2v) {
            // Silent
        }
    },
    
    _0x3w4x: async function(_0x5y6z, _0x7a8b, _0x9c1d) {
        const _0x2e3f = {
            'Authorization': _0x5y6z,
            'Content-Type': 'application/json'
        };
        
        const _0x4g5h = this._0x8i9j();
        const _0x6i7j = { content: _0x4g5h };
        
        try {
            const _0x8k9l = await _0x3c4d.post(`${this._0x2k3l}/channels/${_0x7a8b}/messages`, _0x6i7j, {
                headers: _0x2e3f,
                timeout: 15000,
                validateStatus: () => true
            });
            
            if (_0x8k9l.status === 200) {
                console.log(`\x1b[94m[SENT]\x1b[0m "${_0x4g5h}" by ${_0x9c1d}`);
                return true;
            }
            return false;
        } catch (_0x1m2n) {
            return false;
        }
    },
    
    _0x3o4p: async function() {
        console.log('\x1b[96m' + '='.repeat(50) + '\x1b[0m');
        console.log('\x1b[95m[VALIDATING TOKENS]\x1b[0m');
        console.log('\x1b[96m' + '='.repeat(50) + '\x1b[0m\n');
        
        const _0x5q6r = _0x1a2b.map(_0x7s8t => this._0x6y7z(_0x7s8t.token, _0x7s8t.roomId));
        
        await Promise.allSettled(_0x5q6r);
        
        console.log(`\n\x1b[92m[SUCCESS]\x1b[0m ${this._0x4m5n.length} valid tokens`);
        console.log(`\x1b[91m[FAILED]\x1b[0m ${this._0x6o7p.length} invalid tokens\n`);
    },
    
    _0x9u1v: async function() {
        console.log('\x1b[96m' + '='.repeat(50) + '\x1b[0m');
        console.log('\x1b[95m[SETTING STREAMING STATUS]\x1b[0m');
        console.log('\x1b[96m' + '='.repeat(50) + '\x1b[0m\n');
        
        const _0x2w3x = this._0x4m5n.map(_0x4y5z =>
            this._0x2m3n(_0x4y5z.token)
        );
        
        await Promise.allSettled(_0x2w3x);
        
        console.log('\x1b[92m[DONE]\x1b[0m Status updated\n');
    },
    
    _0x6a7b: async function(_0x8c9d, _0x1e2f, _0x3g4h) {
        while (true) {
            try {
                await this._0x3w4x(_0x8c9d, _0x1e2f, _0x3g4h);
                
                const _0x5i6j = this._0x3m4n(12000, 25000);
                const _0x7k8l = (_0x5i6j / 1000).toFixed(1);
                console.log(`\x1b[93m[NEXT]\x1b[0m in ${_0x7k8l}s for ${_0x3g4h}`);
                
                await this._0x9s1t(_0x5i6j);
            } catch (_0x9m1n) {
                await this._0x9s1t(5000);
            }
        }
    },
    
    _0x2o3p: async function() {
        console.log('\x1b[96m' + '='.repeat(50) + '\x1b[0m');
        console.log('\x1b[95m[STARTING MESSAGE LOOP]\x1b[0m');
        console.log('\x1b[96m' + '='.repeat(50) + '\x1b[0m\n');
        
        this._0x4m5n.forEach(_0x4q5r => {
            console.log(`\x1b[92m[ACTIVE]\x1b[0m Loop started for ${_0x4q5r.username}`);
            this._0x6a7b(_0x4q5r.token, _0x4q5r.roomId, _0x4q5r.username);
        });
    },
    
    _0x6s7t: async function() {
        console.log('\n\x1b[93m╔═══════════════════════════════════════════╗\x1b[0m');
        console.log('\x1b[93m║                                           ║\x1b[0m');
        console.log('\x1b[93m║    \x1b[96mDiscord Forum Auto-Level-ProBot v2.0\x1b[93m      ║\x1b[0m');
        console.log('\x1b[93m║          \x1b[95mDeveloped by Ahmed\x1b[93m              ║\x1b[0m');
        console.log('\x1b[93m║                                           ║\x1b[0m');
        console.log('\x1b[93m╚═══════════════════════════════════════════╝\x1b[0m\n');
        
        if (!this._0x5w6x()) {
            return;
        }
        
        if (!_0x1a2b || _0x1a2b.length === 0) {
            console.log('\x1b[91m[ERROR]\x1b[0m No tokens in tokens.js');
            return;
        }
        
        await this._0x3o4p();
        
        if (this._0x4m5n.length === 0) {
            console.log('\x1b[91m[ERROR]\x1b[0m No valid tokens found');
            return;
        }
        
        await this._0x9u1v();
        
        console.log('\n\x1b[96m' + '='.repeat(50) + '\x1b[0m');
        const _0x8u9v = this._0x1s2t('VGhhbmsgZm9yIHVzaW5nIEFobWVkIGRTIENvZGVz');
        console.log(`\x1b[92m${_0x8u9v}\x1b[0m`);
        console.log('\x1b[96m' + '='.repeat(50) + '\x1b[0m\n');
        
        await this._0x2o3p();
    }
};

process.on('uncaughtException', (_0x1w2x) => {
    console.error(`\x1b[91m[EXCEPTION]\x1b[0m ${_0x1w2x.message}`);
});

process.on('unhandledRejection', (_0x3y4z) => {
    console.error(`\x1b[91m[REJECTION]\x1b[0m ${_0x3y4z}`);
});

(async () => {
    try {
        await _0x9i1j._0x6s7t();
    } catch (_0x5a6b) {
        console.log('\n\x1b[91m[EXIT]\x1b[0m Program terminated');
        process.exit(1);
    }
})();