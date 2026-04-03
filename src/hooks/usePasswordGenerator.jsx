import { useState } from "react";

function getRandomIntInclusive(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); // The maximum is inclusive and the minimum is inclusive
}

const usePasswordGenerator = () => {
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const generatePassword = (checkboxData, charLength) => {
    const password = new Array(charLength);
    const alphabets = "abcdefghijklmnopqrstuvwxyz";
    const symbols = "!@#$%^&*()_+-={}[]:;<>,.?/~`";

    const checked = checkboxData.filter((checkbox) => checkbox.state);

    const parts = charLength / checked.length;

    console.log(parts);

    let currentChecked = 0;

    for (let i = 0; i < password.length; i++) {
      console.log(checked[currentChecked], currentChecked);

      switch (checked[currentChecked].title) {
        case "Include Uppercase Letters": {
          password[i] =
            alphabets[getRandomIntInclusive(0, alphabets.length)].toUpperCase();
        }

        case "Include Lowercase letters": {
          password[i] =
            alphabets[getRandomIntInclusive(0, alphabets.length)].toLowerCase();
        }

        case "Include Numbers": {
          password[i] = getRandomIntInclusive(0, 9);
        }

        case "Include Symbols": {
          password[i] = symbols[getRandomIntInclusive(0, symbols.length)];
        }
      }

      // if (parts % (i + 1) === 0) currentChecked++;

      if (currentChecked === checked.length - 1) {
        currentChecked = 0;
      } else {
        currentChecked++;
      }
    }

    setPassword(password.join(""));
  };

  return { password, generatePassword, errorMessage };
};

export default usePasswordGenerator;
