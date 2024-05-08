# Celus Theme

The website is built on the [HubSpot CMS](https://developers.hubspot.com/docs/cms).

The initial development was done by [bubblebridge](https://www.bubblebridge.com/en/). The handover happened on July 15th 2021.

## Guide to Developing on the HubSpot CMS

[Link](https://developers.hubspot.com/docs/cms/guides/getting-started) to quick start guide to developing on the HubSpot CMS.

Install the cms-cli.

    npm install -g @hubspot/cms-cli

Connect the tools to your HubSpot account.

    hs init

> **hubspot.config.yml** will be created in your current directory

Link the project to your account.
hs watch celus-theme/ celus-redesign-2020/themes/celus-theme/

This will make your project folder available in the Design Tools.

## Git Flow

To ensure good code in production, the flow below must be followed.

### Branches

|             | ENVIRONMENTS | FLOW                                                                                |
| ----------- | ------------ | ----------------------------------------------------------------------------------- |
| **Master**  | Production   | Main branch, only the sprint should be merged here and no push should be made here. |
| **Staging** | Stage        | All branches must be created from this branch                                       |

> Every new feature or adjustment must be performed on a new branch
> created from the sprint branch.

### Commits

All commits must be written in English, using [Gitmoji](https://gitmoji.dev/) as a guide for your messages.

Install the gitmoji-cli.

    npm i -g gitmoji-cli

Create a hook in the repository.

    gitmoji -i

### Tags

Every time that you deploy the **master** branch in **production**, create a new tag containing the version number and description of what was added or modified.

## Code Formatter

The code (css and js) must be formatted using [Prettier](https://prettier.io/).

Install the [extension](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) for VSCode.

Format the file.

    ctrl + shift + i

## Deploy

Do **not change code directly in production**. It is important to follow the git flow, and always deploy the **master**.

Generate [authentication](https://developers.hubspot.com/docs/cms/developer-reference/local-development-cli#auth) for a HubSpot. You can use this command to add credentials for additional accounts.

    hs auth

[Upload](https://developers.hubspot.com/docs/cms/developer-reference/local-development-cli#upload) the master branch to your HubSpot account. Changes will immediately be live.

    hs upload --account=PROD-CELUS celus-theme/ celus-redesign-2020/themes/celus-theme/
