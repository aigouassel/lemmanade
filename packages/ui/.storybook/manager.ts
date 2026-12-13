import { addons } from "storybook/manager-api";

/*
 * Storybook's own UI (the manager), not the stories.
 * Sidebar rule: only Fondations, Carte and Exemples start open; every other section starts collapsed.
 * Storybook only takes the collapsed ones: a new section must be added here to start closed.
 * Ids are the section names in kebab case.
 */
addons.setConfig({
  sidebar: {
    collapsedRoots: ["composants", "composites", "mise-en-page"],
  },
});
