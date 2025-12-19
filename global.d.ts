
declare global {
    interface Array<T> {
      myAt(index: number): T | undefined
      myConcat(...items : (T | T[])[]): Array<T>
    }
  }

  export {}