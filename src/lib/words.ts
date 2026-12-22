const words = ["null", "eines", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];

/** «drei», numbers up to twelve are written out in running text. */
export const numberWord = (value: number): string => words[value] ?? String(value);

/** «Drei», for the start of a sentence or headline. */
export const numberWordCapital = (value: number): string => numberWord(value).replace(/^./, (c) => c.toUpperCase());
