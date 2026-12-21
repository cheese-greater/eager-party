// Picks today's seasonal theme and sets it on <html data-theme="...">.
// This is a plain script in <head> (not a module) so it runs before the first paint,
// which means the page never flashes the default colors before switching to the theme.
//
// It also works out the countdown for the status line: <html data-big-day-theme="...">
// names the theme whose big day is coming up, and data-days-to-big-day says how many days away it is.
// Seasonal themes count down to their own big day; the default theme counts down to the next one.
//
// Theme calendar, by the visitor's local date:
//   Christmas       Dec 1 to Dec 25
//   New Year's      Dec 26 to Jan 6
//   Valentine's     Feb 1 to Feb 14
//   St. Patrick's   Mar 14 to Mar 17
//   Easter          Easter Sunday to the following Sunday (Western date)
//   Fourth of July  Jul 1 to Jul 4
//   Halloween       Oct 1 to Oct 31
//   Thanksgiving    Nov 1 to the Sunday after US Thanksgiving
//
// Preview any theme with ?theme=<name>, for example ?theme=fourthofjuly.

(function () {
  // Keep in step with js/themes/index.js and css/themes.css.
  const THEME_NAMES = [
    "normal",
    "christmas",
    "newyear",
    "valentine",
    "stpatrick",
    "easter",
    "fourthofjuly",
    "halloween",
    "thanksgiving"
  ];

  // Each theme's big day, the one the status line counts down to.
  const BIG_DAYS = {
    christmas: (year) => new Date(year, 11, 25),
    newyear: (year) => new Date(year, 0, 1),
    valentine: (year) => new Date(year, 1, 14),
    stpatrick: (year) => new Date(year, 2, 17),
    easter: (year) => easterSunday(year),
    fourthofjuly: (year) => new Date(year, 6, 4),
    halloween: (year) => new Date(year, 9, 31),
    thanksgiving: (year) => usThanksgiving(year)
  };

  const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

  function themeFor(today) {
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const day = today.getDate();
    const easter = easterSunday(year);

    if (month === 12 && day >= 26) return "newyear";
    if (month === 1 && day <= 6) return "newyear";
    if (month === 12) return "christmas";
    if (month === 2 && day <= 14) return "valentine";
    if (month === 3 && day >= 14 && day <= 17) return "stpatrick";
    if (today >= easter && today <= addDays(easter, 7)) return "easter";
    if (month === 7 && day <= 4) return "fourthofjuly";
    if (month === 10) return "halloween";
    if (month === 11 && today <= addDays(usThanksgiving(year), 3)) return "thanksgiving";
    return "normal";
  }

  // Easter is the first Sunday after the Paschal full moon (the church's table-based estimate of
  // the first full moon from March 21 on). This is the Anonymous Gregorian algorithm
  // (Meeus/Jones/Butcher), with its one-letter variables named for what they hold.
  function easterSunday(year) {
    // Moon phases land on nearly the same calendar dates every 19 years (the Metonic cycle).
    const yearInMoonCycle = year % 19;
    const century = Math.floor(year / 100);
    const yearInCentury = year % 100;

    // A century year is a leap year only once every 400 years, which shifts both the
    // moon's calendar dates and the weekdays.
    const centuryLeapCycles = Math.floor(century / 4);
    const centuryInLeapCycle = century % 4;

    // The 19-year cycle drifts from the real moon by about 8 days every 2,500 years:
    // roughly a day every 300 years (moonDrift), fine-tuned every 2,500 (moonDriftFineTuning).
    const moonDriftFineTuning = Math.floor((century + 8) / 25);
    const moonDrift = Math.floor((century - moonDriftFineTuning + 1) / 3);

    // The Paschal full moon falls this many days after March 21 (0 to 29).
    const daysToFullMoon = (19 * yearInMoonCycle + century - centuryLeapCycles - moonDrift + 15) % 30;

    // Easter falls this many days after the day following the full moon (0 to 6),
    // worked out from which weekday the full moon lands on.
    const leapYearsInCentury = Math.floor(yearInCentury / 4);
    const yearInLeapCycle = yearInCentury % 4;
    const daysToSunday =
      (32 + 2 * centuryInLeapCycle + 2 * leapYearsInCentury - daysToFullMoon - yearInLeapCycle) % 7;

    // 1 in the two rare edge cases of the church's moon table, which would otherwise put Easter a week late.
    const lateEasterCorrection = Math.floor((yearInMoonCycle + 11 * daysToFullMoon + 22 * daysToSunday) / 451);

    // Date rolls days past March 31 over into April.
    const fullMoonDay = 21 + daysToFullMoon;
    return new Date(year, 2, fullMoonDay + 1 + daysToSunday - 7 * lateEasterCorrection);
  }

  // The fourth Thursday of November.
  function usThanksgiving(year) {
    const firstWeekday = new Date(year, 10, 1).getDay();
    const firstThursday = 1 + ((4 - firstWeekday + 7) % 7);
    return new Date(year, 10, firstThursday + 21);
  }

  function addDays(date, days) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  }

  // The big day to count down to: the theme's own, or for the default theme whichever comes next.
  // A seasonal theme can outlast its big day by up to a week, so a big day that recent still counts
  // (the countdown just has nothing to say once it has passed).
  function bigDayFor(theme, today) {
    const themesToConsider = theme === "normal" ? Object.keys(BIG_DAYS) : [theme];
    const earliest = theme === "normal" ? today : addDays(today, -7);
    const year = today.getFullYear();
    const candidates = [];
    for (const name of themesToConsider) {
      for (const candidateYear of [year - 1, year, year + 1]) {
        const date = BIG_DAYS[name](candidateYear);
        if (date >= earliest) candidates.push({ theme: name, date });
      }
    }
    candidates.sort((first, second) => first.date - second.date);
    return candidates[0];
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const requested = new URLSearchParams(location.search).get("theme");
  const theme = THEME_NAMES.includes(requested) ? requested : themeFor(today);
  const bigDay = bigDayFor(theme, today);

  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.bigDayTheme = bigDay.theme;
  // Rounded, because a day with a daylight saving change is an hour short or long.
  root.dataset.daysToBigDay = String(Math.round((bigDay.date - today) / MILLISECONDS_PER_DAY));
})();
