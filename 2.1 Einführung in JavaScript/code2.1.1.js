// Array mit den Noten
const fach = [
  ['Max', 3.5, 4.5, 5],
  ['Anna', 5, 5.9],
  ['Sonja', 4.2, 4.4, 4.5],
  ['Peter', 6, 5, 4.5]
];

//Doppelte for-Schleife für die Darstellung
for (let i = 0; i < fach.length; i++) {
  for (let j = 0; j < fach[i].length; j++) {
    console.log(fach[i][j]);
  }
}