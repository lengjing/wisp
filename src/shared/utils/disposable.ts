export interface IDisposable {
  dispose(): void;
}

export class DisposableStore implements IDisposable {
  private disposables: IDisposable[] = [];
  private _isDisposed = false;

  get isDisposed() {
    return this._isDisposed;
  }

  add<T extends IDisposable>(d: T): T {
    if (this._isDisposed) {
      d.dispose();
    } else {
      this.disposables.push(d);
    }
    return d;
  }

  dispose(): void {
    if (this._isDisposed) return;
    this._isDisposed = true;
    for (let i = this.disposables.length - 1; i >= 0; i--) {
      try {
        this.disposables[i].dispose();
      } catch (e) {
        // swallow or forward to logger
        // console.error(e);
      }
    }
    this.disposables = [];
  }
}
