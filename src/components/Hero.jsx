function Hero({ user }) {
    return (
        <section className="max-w-7xl mx-auto px-8 pt-14 pb-10">

            <p className="text-3xl font-medium text-gray-400 text-center">
                Welcome back
            </p>

            <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight text-white text-center">
                {user?.name}
            </h1>



        </section>
    );
}

export default Hero;