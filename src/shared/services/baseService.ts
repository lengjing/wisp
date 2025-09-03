// baseService.ts
import { DisposableStore, IDisposable } from "../utils/disposable";
import { EventEmitter as Emitter } from "events";
import { ILogger, IServiceOptions } from "../types";

/**
 * BaseService
 * - 生命周期：init() -> start() -> stop() -> dispose()
 * - 事件：onDidStart/onDidStop/onDidChange
 * - 管理可释放资源 & 子服务
 */
export abstract class BaseService implements IDisposable {
  readonly id: string;
  readonly name: string;
  protected logger: ILogger;
  protected config: Record<string, any>;
  private readonly disposables = new DisposableStore();
  private readonly childServices: Set<BaseService> = new Set();

  private _started = false;
  get started() {
    return this._started;
  }

  // events
  private readonly _onDidStart = new Emitter<void>();
  readonly onDidStart = this._onDidStart.event;

  private readonly _onDidStop = new Emitter<void>();
  readonly onDidStop = this._onDidStop.event;

  private readonly _onDidChange = new Emitter<Record<string, any>>();
  readonly onDidChange = this._onDidChange.event;

  constructor(options: IServiceOptions = {}) {
    this.id = options.id ?? `${this.constructor.name}-${Math.random().toString(36).slice(2, 9)}`;
    this.name = options.name ?? this.constructor.name;
    this.logger = options.logger ?? consoleLikeLogger();
    this.config = options.config ?? {};
  }

  // lifecycle hooks for subclasses
  protected async onInit(): Promise<void> {
    // optional override
  }

  protected async onStart(): Promise<void> {
    // optional override
  }

  protected async onStop(): Promise<void> {
    // optional override
  }

  protected onDispose(): void {
    // optional override
  }

  // public API
  async init(): Promise<void> {
    this.logger.info(`[${this.name}] init`);
    await this.onInit();
  }

  async start(): Promise<void> {
    if (this._started) {
      this.logger.warn(`[${this.name}] already started`);
      return;
    }
    this.logger.info(`[${this.name}] start`);
    await this.onStart();
    this._started = true;
    this._onDidStart.fire();
  }

  async stop(): Promise<void> {
    if (!this._started) {
      this.logger.warn(`[${this.name}] not started`);
      return;
    }
    this.logger.info(`[${this.name}] stop`);
    // stop child services first
    for (const child of Array.from(this.childServices)) {
      try {
        await child.stop();
      } catch (e) {
        this.logger.error(`[${this.name}] error stopping child ${child.name}:`, e);
      }
    }
    await this.onStop();
    this._started = false;
    this._onDidStop.fire();
  }

  dispose(): void {
    this.logger.info(`[${this.name}] dispose`);
    try {
      // dispose children
      for (const child of Array.from(this.childServices)) {
        try {
          child.dispose();
        } catch (e) {
          this.logger.error(`[${this.name}] error disposing child ${child.name}:`, e);
        }
      }
      this.childServices.clear();
      this.onDispose();
      this._onDidStart.dispose();
      this._onDidStop.dispose();
      this._onDidChange.dispose();
      this.disposables.dispose();
    } catch (e) {
      // swallow
      this.logger.error(`[${this.name}] dispose error:`, e);
    }
  }

  protected registerDisposable(d: IDisposable) {
    this.disposables.add(d);
    return d;
  }

  addChildService(child: BaseService) {
    this.childServices.add(child);
    this.registerDisposable({ dispose: () => child.dispose() });
  }

  removeChildService(child: BaseService) {
    this.childServices.delete(child);
  }

  // config helpers
  updateConfig(partial: Partial<Record<string, any>>) {
    this.config = { ...this.config, ...partial };
    this._onDidChange.fire(this.config);
  }

  getConfig<T = any>(key: string, defaultValue?: T): T | undefined {
    if (key in this.config) return this.config[key];
    return defaultValue;
  }
}

/**
 * Default lightweight logger that forwards to console (shim)
 */
function consoleLikeLogger(): ILogger {
  return {
    info: (...args: any[]) => console.info(...args),
    warn: (...args: any[]) => console.warn(...args),
    error: (...args: any[]) => console.error(...args),
    debug: (...args: any[]) => console.debug?.(...args) ?? console.log(...args),
  };
}
