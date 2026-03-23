const firstPlayer = {
	name: "Mario",
	velocity: 4,
	maneuverability: 3,
	power: 3,
	points: 0,
}

const secondPlayer = {
	name: "Luigi",
	velocity: 3,
	maneuverability: 4,
	power: 4,
	points: 0,
}

async function rollDice() {
	return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
	let random = Math.random()
	let result;

	switch (true) {
		case random < 0.33:
			result = "Straight";
			break;
		case random < 0.66:
			result = "Curve";
		default:
			result = "Confrontation";
			break;
	}

	return result;
}

async function logRollResult(characterName, block, diceResult, attribute) {
	console.log(
		`${characterName} 🎲 rolled a ${block} ${diceResult} + ${attribute} = ${diceResult+attribute} `
	)
}

async function playRaceEngine(character1, character2) {
  for (let round = 1; round <= 5; round++) {
    console.log(`🏁 round ${round}`);

		// Random block
    let block = await getRandomBlock();
    console.log(`Bloco: ${block}`);

    // Roll the dice
    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();

    // Skill Test
    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;

    if (block === "Straight") {
      totalTestSkill1 = diceResult1 + character1.velocity;
      totalTestSkill2 = diceResult2 + character2.velocity;

      await logRollResult(
        character1.name,
        "velocidade",
        diceResult1,
        character1.velocity
      );

      await logRollResult(
        character2.name,
        "velocidade",
        diceResult2,
        character2.velocity
      );
    }

    if (block === "Curve") {
      totalTestSkill1 = diceResult1 + character1.maneuverability;
      totalTestSkill2 = diceResult2 + character2.maneuverability;

      await logRollResult(
        character1.name,
        "manobrabilidade",
        diceResult1,
        character1.maneuverability
      );

      await logRollResult(
        character2.name,
        "manobrabilidade",
        diceResult2,
        character2.maneuverability
      );
    }

    if (block === "Confrontation") {
      let powerResult1 = diceResult1 + character1.power;
      let powerResult2 = diceResult2 + character2.power;

      console.log(`${character1.name} confronted ${character2.name}! 🥊`);

      await logRollResult(
        character1.name,
        "poder",
        diceResult1,
        character1.power
      );

      await logRollResult(
        character2.name,
        "poder",
        diceResult2,
        character2.power
      );

      if (powerResult1 > powerResult2 && character2.points > 0) {
        console.log(
          `${character1.name} won the match! ${character2.name} lost 1 point 🐢`
        );
        character2.points--;
      }

      if (powerResult2 > powerResult1 && character1.points > 0) {
        console.log(
          `${character2.name} won the match! ${character1.name} lost 1 point 🐢`
        );
        character1.points--;
      }

      console.log(
        powerResult2 === powerResult1
          ? "It's a tie! No points were lost."
          : ""
      );
    }

    // Check the winner
    if (totalTestSkill1 > totalTestSkill2) {
      console.log(`${character1.name} scored a point!`);
      character1.points++;
    } else if (totalTestSkill2 > totalTestSkill1) {
      console.log(`${character2.name} scored a point!`);
      character2.points++;
    }

    console.log("-----------------------------");
  }
}

async function declareWinner(character1, character2) {
  console.log("Final Result:");
  console.log(`${character1.name}: ${character1.points} point(s)`);
  console.log(`${character2.name}: ${character2.points} point(s)`);

  if (character1.points > character2.points)
    console.log(`\n${character1.name} won the race! Congratulations! 🏆`);
  else if (character2.points > character1.points)
    console.log(`\n${character2.name} won the race! Congratulations! 🏆`);
  else console.log("The race ended in a tie!");
}

(async function main() {
  console.log(
    `🏁🚨 Race between ${firstPlayer.name} and ${secondPlayer.name} starting...\n`
  );

  await playRaceEngine(firstPlayer, secondPlayer);
  await declareWinner(firstPlayer, secondPlayer);
})();
