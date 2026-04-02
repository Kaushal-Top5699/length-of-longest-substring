const lengthOfLongestSubstring = (s) => {
    let i = 0
    let j = 0
    let len = 0
    if (s.length === 0) return len
    let set = new Set()
    while (i <= j && j < s.length) {
        if (i === j && set.size === 0) {
            set.add(s[j])
            len = Math.max(len, j - i + 1)
            j += 1
        } else if (!set.has(s[j])) {
            set.add(s[j])
            len = Math.max(len, j - i + 1)
            j += 1
        } else if (set.has(s[j])) {
            set.delete(s[i])
            i += 1
        }
    }
    if (j >= s.length) len = Math.max(len, j - i)
    return len
}

let str = "pwwkew"
console.log(lengthOfLongestSubstring(str))