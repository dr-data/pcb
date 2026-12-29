"use strict";
// LCEDA Pro CLI adapter for PCB geometry
// Bridge between Node.js CLI and the LCEDA editor via lceda-pro.exe
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LcedaCliAdapter = void 0;
var child_process_1 = require("child_process");
// LCEDA Pro CLI wrapper
var LcedaCliAdapter = /** @class */ (function () {
    function LcedaCliAdapter(options) {
        this.cliPath = options.cliPath;
        this.sessionId = options.sessionId;
        this.timeoutMs = options.timeoutMs;
    }
    // Invoke JavaScript code in the editor session via Node.js spawn (stdio:'pipe')
    LcedaCliAdapter.prototype.invoke = function (code, args) {
        return __awaiter(this, void 0, void 0, function () {
            var argsJson;
            var _this = this;
            return __generator(this, function (_a) {
                argsJson = args ? JSON.stringify(args) : undefined;
                return [2 /*return*/, new Promise(function (resolve, reject) {
                        var args = [
                            'invoke',
                            '--session', _this.sessionId,
                            '--code', code,
                        ];
                        if (argsJson) {
                            args.push('--args', JSON.stringify(argsJson));
                        }
                        args.push('--timeout', String(_this.timeoutMs));
                        // Use pipe approach: spawn with stdio:'pipe' and capture stdout via pipe
                        var child = (0, child_process_1.spawn)(_this.cliPath, args, { stdio: 'pipe' });
                        var stdout = '';
                        var stderr = '';
                        child.stdout.on('data', function (data) {
                            stdout += data.toString();
                        });
                        child.stderr.on('data', function (data) {
                            stderr += data.toString();
                        });
                        child.on('close', function (code) {
                            if (code === 0) {
                                try {
                                    var result = JSON.parse(stdout);
                                    resolve(result);
                                }
                                catch (e) {
                                    reject(new Error("Failed to parse CLI output: ".concat(stdout)));
                                }
                            }
                            else {
                                reject(new Error("CLI exited with code ".concat(code, ": ").concat(stderr)));
                            }
                        });
                    })];
            });
        });
    };
    // Doctor command to probe the endpoint via Node.js spawn (stdio:'pipe')
    LcedaCliAdapter.prototype.doctor = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve, reject) {
                        var child = (0, child_process_1.spawn)(_this.cliPath, ['doctor'], { stdio: 'pipe' });
                        var stdout = '';
                        var stderr = '';
                        child.stdout.on('data', function (data) {
                            stdout += data.toString();
                        });
                        child.stderr.on('data', function (data) {
                            stderr += data.toString();
                        });
                        child.on('close', function (code) {
                            if (code === 0) {
                                try {
                                    var result = JSON.parse(stdout);
                                    resolve(result);
                                }
                                catch (e) {
                                    reject(new Error("Failed to parse doctor output: ".concat(stdout)));
                                }
                            }
                            else {
                                reject(new Error("Doctor exited with code ".concat(code, ": ").concat(stderr)));
                            }
                        });
                    })];
            });
        });
    };
    // Session list command via Node.js spawn (stdio:'pipe')
    LcedaCliAdapter.prototype.sessionList = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve, reject) {
                        var child = (0, child_process_1.spawn)(_this.cliPath, ['session', 'list'], { stdio: 'pipe' });
                        var stdout = '';
                        var stderr = '';
                        child.stdout.on('data', function (data) {
                            stdout += data.toString();
                        });
                        child.stderr.on('data', function (data) {
                            stderr += data.toString();
                        });
                        child.on('close', function (code) {
                            if (code === 0) {
                                try {
                                    var result = JSON.parse(stdout);
                                    resolve(result);
                                }
                                catch (e) {
                                    reject(new Error("Failed to parse session list output: ".concat(stdout)));
                                }
                            }
                            else {
                                reject(new Error("Session list exited with code ".concat(code, ": ").concat(stderr)));
                            }
                        });
                    })];
            });
        });
    };
    return LcedaCliAdapter;
}());
exports.LcedaCliAdapter = LcedaCliAdapter;
