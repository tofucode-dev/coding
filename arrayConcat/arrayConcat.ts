/**
 * @template T
 * @param {...(T | Array<T>)} items
 * @return {Array<T>}
 */
Array.prototype.myConcat = function <T>(
  this: T[],
  ...items: (T | T[])[]
): T[] {
    
  const newArr: Array<T> = [...this];
  
    for (const item of items) {
      if (Array.isArray(item)) {
        newArr.push(...item);
      } else {
        newArr.push(item);
      }
    }
    return newArr;
};

const c = [1, 2, 3];
const g = 'abs';

console.log(c.myConcat([4, 5, 6]));
