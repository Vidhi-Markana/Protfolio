/**
 * Whether the visitor is already inside the site. Lives in memory, so the opening curtain
 * plays on a fresh load of the home page but not when coming back from a project page.
 */
let seen = false;

export const introSeen = () => seen;
export const markIntroSeen = () => {
  seen = true;
};
