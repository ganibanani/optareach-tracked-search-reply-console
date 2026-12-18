<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# OptaReach Tracked Search Reply Console

## Overview
Open-source OptaReach tracked search reply console built around the OptaReach public API.

## Project Goal
Build a review-first console for inspecting tracked-search results and sending a reply through the API only after user action.

## Features
- Result queue
- Context preview
- Draft editor
- Explicit send action
- Job feedback
- History

## Architecture
The application is built using [Next.js](https://nextjs.org), [React](https://reactjs.org), and [TypeScript](https://www.typescriptlang.org).

## Installation
1. Clone the repository: `git clone <repository-url>`
2. Navigate to the project directory: `cd optareach-tracked-search-reply-console`
3. Install dependencies: `npm install`

## Environment Variables
Create a `.env` file in the root directory and add your OptaReach API key:
```
OPTAREACH_API_KEY=your_key_here
```

## API Usage
Refer to the [OptaReach API Documentation](https://docs.optareach.com/api-reference/trackedsearches/list-tracked-searches) for more details.

## Project Structure
```
optareach-tracked-search-reply-console/
│
├── public/                # Static files
├── src/                   # Source code
│   ├── components/        # React components
│   ├── pages/             # Next.js pages
│   └── styles/            # Styles
├── .env.example            # Environment variable example
├── .gitignore              # Git ignore file
├── LICENSE                 # Project license
└── package.json            # Project metadata
```

## Contributing
We welcome contributions! Please submit a pull request or open an issue for discussion.

## License
This project is licensed under the MIT License.

## Explore OptaReach
Explore more at [OptaReach Website](https://optareach.com).