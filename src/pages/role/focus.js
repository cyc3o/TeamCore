// "Web3 & smart contracts" as a label: Web3 & Smart Contracts. A name with its own capitals, such as iOS, keeps them.
export const focusLabel = (text) => text.replace(/(^|\s)([a-z])(?=[a-z]*(\s|$))/g, (_, gap, letter) => gap + letter.toUpperCase())
