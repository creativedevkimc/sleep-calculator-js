function getSleepHour(day) {
  switch (day) {
    case 0:
      return 8;
    case 1:
      return 8;
    case 2:
      return 8;
    case 3:
      return 8;
    case 4:
      return 8;
    case 5:
      return 8;
    default:
      return 8; // Saturday
  }
}

let totalSleep = 0;

for (let day = 0; day <= 6; day++) {
  totalSleep += getSleepHour(day);
}

console.log(totalSleep); // 55

function getActualSleepHours() {
  return totalSleep;
}

console.log(getActualSleepHours());

function getIdealSleepHours(idealHours) {
  return idealHours * 7;
}

console.log(getIdealSleepHours(8));

function calculateSleepDebt() {
  const actualSleepHours = getActualSleepHours();
  const idealSleepHours = getIdealSleepHours(8);

  if (actualSleepHours === idealSleepHours) {
    console.log("You got the perfect amount of sleep!");
  } else if (actualSleepHours > idealSleepHours) {
    console.log(
      `You got ${actualSleepHours - idealSleepHours} hour(s) more sleep than needed.`
    );
  } else {
    console.log(
      `You should get some rest. You are missing ${
        idealSleepHours - actualSleepHours
      } hour(s) of sleep.`
    );
  }
}

calculateSleepDebt();
