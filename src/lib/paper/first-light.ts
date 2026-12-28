import { CITIES, sunAt } from "@/lib/paper/daylight";
import { makeLight, NIGHTFALL } from "@/lib/paper/light";

/**
 * A small script for the top of the page. It sets the light for the visitor's time before anything is drawn,
 * because the page is built ahead of time and can't know what time it is for them.
 */
export const firstLight = `(() => {
  const date = new Date();
  const city = ${JSON.stringify(CITIES)}[Intl.DateTimeFormat().resolvedOptions().timeZone];
  const sun = (${sunAt.toString()})(date, city, -date.getTimezoneOffset());
  const light = (${makeLight.toString()})();
  const vars = { ...light.shadowVars(sun), ...light.skyVars(sun, sun > ${NIGHTFALL} ? 1 : 0), ...light.placeVars(sun) };
  for (const name in vars) document.documentElement.style.setProperty(name, vars[name]);
})()`;
