async function Home() {
    await new Promise((resolve) => setTimeout(resolve, 3000));

    return <div>HELLO WORlD!</div>;
}

export default Home;
