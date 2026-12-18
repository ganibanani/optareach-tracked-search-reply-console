import { FC } from 'react';
import Head from 'next/head';

const Home: FC = () => {
  return (
    <div>
      <Head>
        <title>OptaReach Tracked Search Reply Console</title>
        <meta name="description" content="Open-source optareach tracked search reply console built around the OptaReach public API." />
      </Head>
      <main>
        <h1>Welcome to OptaReach Tracked Search Reply Console</h1>
        <p>This application helps you inspect tracked-search results and send replies through the OptaReach API.</p>
      </main>
    </div>
  );
};

export default Home;