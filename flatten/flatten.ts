/**
 * @param {Array<*|Array>} value
 * @return {Array}
 */

type NestedArray<T> = Array<T | NestedArray<T>>

// Solution with flatMap
export default function flatten<T>(value: NestedArray<T>): Array<T> {
    
        if(!Array.isArray(value)) {
            return value
        }
       
       return value.flatMap((v) => {
        if(Array.isArray(v)) {
            return flatten(v)
        } else {
            return v
        }
    })
 
}

// Solution without flatMap
export function flattenPure<T>(value: NestedArray<T>): T[] {
    const result: T[] = []

    for(const v of value) {
        if(Array.isArray(v)) {
            const flattened = flattenPure(v)
            for(const item of flattened){
                result.push(item)
            }        
        } else {
            result.push(v)
        }
    }

    return result

}

console.log(flatten([1, [2]]))
console.log(flattenPure([1, [2]]))