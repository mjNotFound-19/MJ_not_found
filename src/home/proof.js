// Which projects prove a skill. Each project card lists, in data-proves, the exact names (from the skills list) of
// the skills its own text shows, separated by semicolons. Matching is exact and ignores case, so a proof dot never
// depends on one name happening to contain another.

// "Python; Node.js" -> ["python", "node.js"]
export const parseProves = (value = "") => value.split(";").map((name) => name.trim().toLowerCase()).filter(Boolean);

// The projects ({ proves: string[] }) that list this skill.
export const proofFor = (skill, projects) => {
  const name = skill.trim().toLowerCase();
  return projects.filter((project) => project.proves.includes(name));
};
