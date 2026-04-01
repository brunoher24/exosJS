const container = document.currentScript.parentElement;

const exercices = [
    {
        instructions: 'Créer une variable nommée "nombres" représentant un tableau de nombres allant de 1 à 10.',
        preCode: '// let nombres = ...'
    },
    {
        instructions:  'Créer 2 variables "premierFruit", et "dernierFruit" récupérant le premier fruit et le dernier fruit du tableau "fruits".',
        preCode: `let fruits = ["Ananas", "Poire", "Pomme", "Banane", "Kiwi", "Mangue"]; \n// let premierFruit = ...`
    },
    {
        instructions:  'Afficher dans la console le 2ème élément du tableau "Fruits"',
        preCode: `let fruits = ["Ananas", "Poire", "Pomme", "Banane", "Kiwi", "Mangue"];`
    },
    {
        instructions:  'Créer un tableau nommé "nombres" qui contient 5 nombres différents de votre choix',
        preCode: ``
    },
    {
        instructions:  'Stocker la longueur du tableau "nombres" dans une variable nommée "longueur" ',
        preCode: `const nombres = [1,2,3]`
    },
    {
        instructions:  'Ajouter le nombre 17816 dans le tableau ci-dessous à l\'aide de la méthode .push()',
        preCode: `let grandNombres = [15118, 11816, 1916, 116];`
    },
    {
        instructions:  'Declarer une chaîne de caractères vide nommée "chaineVide"',
        preCode: ``
    },
    {
        instructions:  'Afficher dans la console tous les éléments du tableau "nombres" grâce à une boucle for',
        preCode: `let nombres = Array.from(Array(207).keys());`
    },
];

exercices.forEach((exo, i) => {
  const index = i + 1;

  const div = document.createElement("div");
  div.className = "exercise";

  div.innerHTML = `
    <h2>${index}. Exercice</h2>
    <p>${exo.instructions}</p>
    <textarea id="code${index}">${exo.preCode}</textarea>
    <button onclick="runCode('code${index}','result${index}','exo_${index}')">Exécuter</button>
    <div class="result" id="result${index}"></div>
  `;

  container.appendChild(div);
});

const CONGRATS_MSG = "Bravo !";
const ERROR_MSG = "Erreur";

function tests(code, testId) {
  let testCode = "";
  if (testId === "exo_1") {
    testCode +=
      "return nombres.join(',') === '1,2,3,4,5,6,7,8,9,10' ? CONGRATS_MSG : ERROR_MSG;";
  } else if (testId === "exo_2") {
    if (!/fruits\[0\]/.test(code)) {
      testCode += "return ERROR_MSG;";
    } else {
      testCode +=
        "return (premierFruit === fruits[0] && dernierFruit === fruits[fruits.length-1]) ? CONGRATS_MSG : ERROR_MSG;";
    }
  } else if (testId === "exo_3") {
    testCode +=
      "return Array.isArray(fruits) && fruits.length === 3 ? CONGRATS_MSG : ERROR_MSG;";
  } else if (testId === "exo_4") {
    testCode += "return nombres.length === 5 && !isNaN(parseInt(nombres.join(''))) ? CONGRATS_MSG : ERROR_MSG;";
  } else if (testId === "exo_5") {
    testCode +=
      "return nombres.length === longueur ? CONGRATS_MSG : ERROR_MSG;";
  } else if (testId === "exo_6") {
    if (!/\.push\(17816\)/.test(code)) {
      testCode += "return ERROR_MSG;";
    } else {
      testCode += "return grandNombres[4] === 17816 ? CONGRATS_MSG : ERROR_MSG;"; 
    }
  } else if (testId === "exo_7") {
    testCode += "return chaineVide.trim() === chaineVide && chaineVide.length === 0 ? CONGRATS_MSG : ERROR_MSG;";
  } else if (testId === "exo_8") {
    testCode += "return true ? CONGRATS_MSG : ERROR_MSG;";
  }
  return "(function(){ " + code + ";" + testCode + "})();";
}

function runCode(textareaId, resultId, testId) {
  let code = document.getElementById(textareaId).value;
  const resultDiv = document.getElementById(resultId);

  try {
    let output = "";
    const consoleLog = console.log;

    console.log = function (...args) {
      output += args.join(" ") + "<br>";
    };

    const formatedCodeForTest = tests(code, testId);
    consoleLog(formatedCodeForTest);
    let result = eval(formatedCodeForTest);
    console.log = consoleLog;

    if (result === CONGRATS_MSG) {
      startFireworks();
    }

    resultDiv.innerHTML =
      output || (result !== undefined ? result : "Exécuté !");
  } catch (error) {
    resultDiv.innerHTML = "Erreur : " + error.message;
  }
}
