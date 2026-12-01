String.prototype.replaceAt = function(index: number, text: string): string {
  return this.slice(0, index) + text + this.slice(index + (text.length || 1), this.length)
}

console.log("test".replaceAt(2, "")) // "tet"
console.log("test".replaceAt(2, "a")) // "teat"
console.log("test".replaceAt(2, "ab")) // "teab"
console.log("test".replaceAt(2, "abc")) // "teabc"

String.prototype.shuffle = function(): string {
  var original: String = this
  var out: string = ""
  while (original.length > 0) {
    const r: number = Math.floor(Math.random() * original.length)
    out += original.slice(r, r + 1)
    original = original.replaceAt(r, "")
  }
  return out
}

console.log("Hello, world!".shuffle()) // "rllwde,H o!lo"
