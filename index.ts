String.prototype.replaceAt = function(index: number, text: string): string {
  return this.slice(0, index) + text + this.slice(index + (text.length || 1), this.length)
}

console.log("test".replaceAt(2, ""))
console.log("test".replaceAt(2, "a"))
console.log("test".replaceAt(2, "ab"))
console.log("test".replaceAt(2, "abc"))

