export interface ILogService extends IDisposable {
    readonly serviceId: string;
    trace(message: string, ...args: any[]): void;
    debug(message: string, ...args: any[]): void;
    info(message: string, ...args: any[]): void;
    warn(message: string, ...args: any[]): void;
    error(message: string, ...args: any[]): void;
    critical(message: string, ...args: any[]): void;
}

// 1.6 一个简单的 LogService 实现（用于演示）
export class ConsoleLogService implements ILogService {
    readonly serviceId = 'ConsoleLogService';
    constructor(private readonly _prefix: string = '') { }

    private _format(level: string, message: string, args: any[]): string {
        return `[${new Date().toISOString()}] [${level}] [${this._prefix}] ${message} ${args.map(a => String(a)).join(' ')}`;
    }

    trace(message: string, ...args: any[]): void { console.log(this._format('TRACE', message, args)); }
    debug(message: string, ...args: any[]): void { console.debug(this._format('DEBUG', message, args)); }
    info(message: string, ...args: any[]): void { console.info(this._format('INFO', message, args)); }
    warn(message: string, ...args: any[]): void { console.warn(this._format('WARN', message, args)); }
    error(message: string, ...args: any[]): void { console.error(this._format('ERROR', message, args)); }
    critical(message: string, ...args: any[]): void { console.error(this._format('CRITICAL', message, args)); }

    dispose(): void {
        // ConsoleLogService 通常不需要特殊清理
    }
}
