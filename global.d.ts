export { }

declare global {
  interface String {
    /**
     * Replace part of the string with the input parameter starting from index.
     *
     * @param index Starting index of part of the string that needs to be replaced
     * @param text Replacement string.
     * @example
     *  "Hello, world!".replaceAt(0, "Apple") // "Apple, world!"
     *
     */
    replaceAt(index: number, text: string): string

    /**
     * Randomly reorder the characters within the string.
     *
     * @example
     * "Hello, world!".shuffle() // "rllwde,H o!ll"
     *
     */
    shuffle(): string
  }
}
