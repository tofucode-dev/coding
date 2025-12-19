/**
 * @param {number} index
 * @return {any | undefined}
 */
Array.prototype.myAt = function<T> (this: ArrayLike<T>, index: number): T | undefined {
    const len = this.length;
    const relativeIndex = Number(index);
    const k = relativeIndex >= 0 ? relativeIndex : len + relativeIndex;
  
    if (k < 0 || k >= len) {
      return undefined;
    }
  
    return this[k];
  };


  const a = [42, 34]
  const b = '123'

  console.log(a.myAt(0)) // "42"

  console.log(Array.prototype.myAt.call(b, 1)); // "2"